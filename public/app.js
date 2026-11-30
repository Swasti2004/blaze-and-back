// Touch Grass Planner front end - Mobile-First Progressive Web App.
// No build step, no tracking, open data.

"use strict";

const $ = (id) => document.getElementById(id);

const state = {
  coords: null, // {lat, lon} once the browser location is granted
  current: null, // the suggestion the person picked
  busy: false,
  deferredInstallPrompt: null,
  activeCompanionTimer: null,
  wakeLock: null,
  selectedPhotoData: null,
};

const CATEGORY_LABEL = {
  park: "Park",
  garden: "Garden",
  nature: "Nature reserve",
  viewpoint: "Viewpoint",
  peak: "Peak",
  beach: "Beach",
};
const EFFORT_LABEL = { easy: "Easy", moderate: "Moderate", active: "Active" };

// Subtle haptic tap on mobile devices
function haptic(ms = 12) {
  try {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(ms);
    }
  } catch {
    /* Ignore if not permitted */
  }
}

// Gentle synthesised chime using Web Audio API (no external mp3 needed)
function playGentleChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    // Pleasant dual harmonic chime: D5 (587.33Hz) -> A5 (880Hz)
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.35, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 1.2);
  } catch (err) {
    console.warn("Audio chime not available:", err);
  }
}

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "className") node.className = value;
    else if (key === "dataset") Object.assign(node.dataset, value);
    else node.setAttribute(key, value);
  }
  for (const child of children) {
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

function showError(message) {
  const box = $("error");
  box.textContent = message;
  box.hidden = !message;
  if (message) {
    box.tabIndex = -1;
    box.focus();
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

// ---------- Service Worker & PWA Registration ----------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => {
        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                console.log("Touch Grass updated: ready for offline use.");
              }
            });
          }
        });
      })
      .catch((err) => {
        console.warn("ServiceWorker registration failed:", err);
      });
  });
}

// ---------- Offline Status Detection ----------
function updateOnlineStatus() {
  const offlineBanner = $("offline-banner");
  if (!offlineBanner) return;
  if (!navigator.onLine) {
    offlineBanner.hidden = false;
  } else {
    offlineBanner.hidden = true;
  }
}
window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);
updateOnlineStatus();

// ---------- App Navigation & View Switching ----------
function switchTab(targetTab) {
  const tabs = document.querySelectorAll(".nav-tab, .bottom-nav-item");
  const views = {
    plan: $("view-plan"),
    outing: $("view-outing"),
    journal: $("view-journal"),
    settings: $("view-settings"),
  };

  const pageTitles = {
    plan: "Planning Outing",
    outing: "Active Outing & Map",
    journal: "Field Journal & Habits",
    settings: "Preferences & AI",
  };

  const pageTag = $("current-page-tag");
  if (pageTag && pageTitles[targetTab]) {
    pageTag.textContent = pageTitles[targetTab];
  }

  tabs.forEach((tab) => {
    const isTarget = tab.dataset.tab === targetTab;
    tab.classList.toggle("active", isTarget);
    tab.setAttribute("aria-selected", isTarget ? "true" : "false");
  });

  Object.entries(views).forEach(([name, el]) => {
    if (!el) return;
    const isTarget = name === targetTab;
    el.hidden = !isTarget;
    el.classList.toggle("active", isTarget);
  });

  if (targetTab === "outing") {
    const hasOuting = !!state.current;
    if ($("outing-empty-state")) $("outing-empty-state").hidden = hasOuting;
    if ($("outing")) $("outing").hidden = !hasOuting;
    if (leafletMap) {
      setTimeout(() => {
        try { leafletMap.invalidateSize(); } catch {}
      }, 150);
    }
  } else if (targetTab === "journal") {
    renderFieldJournalList();
    renderBadges();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-tab, .bottom-nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    haptic(15);
    switchTab(btn.dataset.tab);
  });
});

const goToPlanBtn = $("go-to-plan-btn");
if (goToPlanBtn) {
  goToPlanBtn.addEventListener("click", () => {
    haptic(15);
    switchTab("plan");
  });
}

const backToSuggestionsBtn = $("back-to-suggestions-btn");
if (backToSuggestionsBtn) {
  backToSuggestionsBtn.addEventListener("click", () => {
    haptic(15);
    switchTab("plan");
    const results = $("results");
    if (results && !results.hidden) {
      results.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

// Set initial tab state
switchTab("plan");

// ---------- Settings & Preferences ----------
const prefAllowDark = $("pref-allow-dark");
if (prefAllowDark) {
  const stored = localStorage.getItem("tg_allow_after_dark");
  prefAllowDark.checked = stored !== null ? stored === "true" : true;
  prefAllowDark.addEventListener("change", () => {
    localStorage.setItem("tg_allow_after_dark", String(prefAllowDark.checked));
  });
}

function getAllowAfterDark() {
  const stored = localStorage.getItem("tg_allow_after_dark");
  return stored !== null ? stored === "true" : true;
}

const settingsInstallBtn = $("settings-install-btn");
if (settingsInstallBtn) {
  settingsInstallBtn.addEventListener("click", () => {
    if (state.deferredInstallPrompt) {
      triggerInstall();
    } else if (isIosSafari()) {
      showIosHint();
    }
  });
}

// ---------- PWA Install Prompt Banner & iOS Hint ----------
const installBanner = $("install-banner");
const installBtn = $("install-btn");
const dismissInstallBtn = $("dismiss-install-btn");
const manualInstallBtn = $("manual-install-btn");
const iosHint = $("ios-install-hint");
const dismissIosHint = $("dismiss-ios-hint");

function hideInstallBanner() {
  if (installBanner) {
    installBanner.hidden = true;
    installBanner.style.setProperty("display", "none", "important");
  }
}
function showInstallBanner() {
  if (installBanner) {
    installBanner.hidden = false;
    installBanner.style.removeProperty("display");
  }
}
function hideIosHint() {
  if (iosHint) {
    iosHint.hidden = true;
    iosHint.style.setProperty("display", "none", "important");
  }
}
function showIosHint() {
  if (iosHint) {
    iosHint.hidden = false;
    iosHint.style.removeProperty("display");
  }
}
hideIosHint();

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  if (!sessionStorage.getItem("tg_install_dismissed")) {
    showInstallBanner();
  }
  if (manualInstallBtn) manualInstallBtn.hidden = false;
  if (settingsInstallBtn) settingsInstallBtn.hidden = false;
});

window.addEventListener("appinstalled", () => {
  state.deferredInstallPrompt = null;
  hideInstallBanner();
  if (manualInstallBtn) manualInstallBtn.hidden = true;
  if (settingsInstallBtn) settingsInstallBtn.hidden = true;
});

async function triggerInstall() {
  haptic();
  if (!state.deferredInstallPrompt) return;
  state.deferredInstallPrompt.prompt();
  await state.deferredInstallPrompt.userChoice;
  state.deferredInstallPrompt = null;
  hideInstallBanner();
  if (manualInstallBtn) manualInstallBtn.hidden = true;
  if (settingsInstallBtn) settingsInstallBtn.hidden = true;
}

if (installBtn) installBtn.addEventListener("click", triggerInstall);
if (manualInstallBtn) {
  manualInstallBtn.addEventListener("click", () => {
    if (state.deferredInstallPrompt) {
      triggerInstall();
    } else if (isIosSafari()) {
      showIosHint();
    }
  });
}
if (dismissInstallBtn) {
  dismissInstallBtn.addEventListener("click", (e) => {
    e.preventDefault();
    haptic();
    hideInstallBanner();
    sessionStorage.setItem("tg_install_dismissed", "true");
  });
}

function isIosSafari() {
  const ua = window.navigator.userAgent;
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isWebview = navigator.standalone || window.matchMedia("(display-mode: standalone)").matches;
  return isIos && !isWebview;
}

if (dismissIosHint) {
  dismissIosHint.addEventListener("click", (e) => {
    e.preventDefault();
    haptic();
    hideIosHint();
    localStorage.setItem("tg_ios_hint_dismissed", "true");
  });
}
if (isIosSafari()) {
  if (manualInstallBtn) manualInstallBtn.hidden = false;
  if (!localStorage.getItem("tg_ios_hint_dismissed")) {
    setTimeout(showIosHint, 2500);
  }
}

// ---------- Habit Tracker, Streaks & Badges ----------
const BADGE_DEFINITIONS = [
  { id: "first_sprout", icon: "🌱", title: "First Sprout", desc: "Completed your first outdoor break" },
  { id: "trail_blazer", icon: "🔥", title: "Trail Blazer", desc: "Maintained a 3-day outdoor streak" },
  { id: "sunset_seeker", icon: "🌅", title: "Sunset Seeker", desc: "Stepped out during golden hour or evening" },
  { id: "park_hopper", icon: "🏞️", title: "Park Hopper", desc: "Explored 3 or more distinct places" },
  { id: "century_club", icon: "⏱️", title: "Century Club", desc: "Logged 100+ total minutes outdoors" },
];

function getHabitData() {
  try {
    const raw = localStorage.getItem("tg_habit_data");
    if (raw) return JSON.parse(raw);
  } catch {}
  return { streak: 0, lastDate: null, totalMinutes: 0, badges: [], placesSeen: [] };
}

function saveHabitData(data) {
  try {
    localStorage.setItem("tg_habit_data", JSON.stringify(data));
  } catch {}
}

function renderHabits() {
  const data = getHabitData();
  const streakEl = $("streak-days");
  const totalEl = $("total-minutes-out");
  const badgesRow = $("badges-row");

  if (streakEl) streakEl.textContent = data.streak || 0;
  if (totalEl) totalEl.textContent = data.totalMinutes || 0;

  if (badgesRow) {
    badgesRow.replaceChildren();
    for (const b of BADGE_DEFINITIONS) {
      if (data.badges.includes(b.id)) {
        badgesRow.append(
          el("span", { className: "badge-item", title: `${b.title}: ${b.desc}` }, `${b.icon} ${b.title}`)
        );
      }
    }
  }
}

function logCompletedHabit(outing, mood, note, photoUrl) {
  const data = getHabitData();
  const todayStr = new Date().toISOString().slice(0, 10);

  // Calculate streak
  if (data.lastDate) {
    const last = new Date(data.lastDate);
    const today = new Date(todayStr);
    const diffDays = Math.round((today - last) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      data.streak += 1;
    } else if (diffDays > 1) {
      data.streak = 1;
    }
  } else {
    data.streak = 1;
  }
  data.lastDate = todayStr;

  const outingMins = 2 * (outing.walk_minutes || 0) + (outing.duration_minutes || 0);
  data.totalMinutes = (data.totalMinutes || 0) + outingMins;

  if (!data.placesSeen.includes(outing.place_id)) {
    data.placesSeen.push(outing.place_id);
  }

  // Award badges
  if (!data.badges.includes("first_sprout")) data.badges.push("first_sprout");
  if (data.streak >= 3 && !data.badges.includes("trail_blazer")) data.badges.push("trail_blazer");
  if (data.placesSeen.length >= 3 && !data.badges.includes("park_hopper")) data.badges.push("park_hopper");
  if (data.totalMinutes >= 100 && !data.badges.includes("century_club")) data.badges.push("century_club");

  saveHabitData(data);
  renderHabits();

  // Save to local journal entries
  saveJournalEntry({
    date: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
    place_name: outing.place_name,
    category: outing.category,
    minutes: outingMins,
    mood,
    note,
    photoUrl,
  });
}

function getJournalEntries() {
  try {
    return JSON.parse(localStorage.getItem("tg_journal_entries")) || [];
  } catch {
    return [];
  }
}

function saveJournalEntry(entry) {
  try {
    const entries = getJournalEntries();
    entries.unshift(entry);
    localStorage.setItem("tg_journal_entries", JSON.stringify(entries.slice(0, 25)));
  } catch {}
}

// ---------- Engine Health Status ----------
async function checkHealth() {
  const status = $("engine-status");
  try {
    const res = await fetch("/api/health");
    const data = await res.json();
    if (data.offline) {
      status.textContent = "Offline mode. Using cached rules and saved outings.";
      status.dataset.state = "warn";
    } else if (data.cloud_provider) {
      status.textContent = `Cloud AI ready: ${data.cloud_provider}.`;
      status.dataset.state = "ready";
    } else if (data.ollama && data.model_available) {
      status.textContent = `Local model ready: ${data.model}.`;
      status.dataset.state = "ready";
    } else {
      status.textContent = "⚡ Fast Smart Engine ready (instant suggestions).";
      status.dataset.state = "ready";
    }
  } catch {
    status.textContent = "⚡ Fast Smart Engine ready (instant suggestions).";
    status.dataset.state = "ready";
  }
}

// ---------- Form Controls ----------
function setMinutes(mins) {
  const val = Math.min(240, Math.max(15, Number(mins)));
  $("minutes").value = val;
  $("minutes-out").textContent = val;

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.mins) === val);
  });
}

$("minutes").addEventListener("input", (event) => setMinutes(event.target.value));

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    haptic(15);
    setMinutes(btn.dataset.mins);
  });
});

$("place").addEventListener("input", () => {
  if ($("place").value.trim()) {
    state.coords = null;
    $("locate-status").textContent = "";
  }
});

$("locate").addEventListener("click", () => {
  haptic();
  const out = $("locate-status");
  if (!window.isSecureContext || !navigator.geolocation) {
    out.textContent = "Location needs https or localhost. Type a town or city instead.";
    return;
  }
  out.textContent = "Finding your location...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      $("place").value = "";
      out.textContent = "Location set.";
      haptic(25);
    },
    () => {
      state.coords = null;
      out.textContent = "Could not get your location. Type a town or city instead.";
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
  );
});

function readForm() {
  const interests = [...document.querySelectorAll('input[name="interest"]:checked')].map((i) => i.value);
  const custom = $("custom-interests") ? $("custom-interests").value.trim() : "";
  if (custom) {
    for (const part of custom.split(",")) {
      const clean = part.trim().toLowerCase();
      if (clean && !interests.includes(clean)) interests.push(clean);
    }
  }

  const body = {
    minutes: Number($("minutes").value),
    energy: document.querySelector('input[name="energy"]:checked').value,
    interests: interests.slice(0, 8),
    allow_after_dark: getAllowAfterDark(),
  };
  if (state.coords) {
    body.lat = state.coords.lat;
    body.lon = state.coords.lon;
  } else {
    body.place = $("place").value.trim();
  }
  return body;
}

function setBusy(busy) {
  state.busy = busy;
  const button = $("go");
  const surprise = $("surprise");
  button.disabled = busy;
  if (surprise) surprise.disabled = busy;
  button.textContent = busy ? "Finding nearby places..." : "Find somewhere outside";
}

async function requestSuggestions(overrideInterests = null) {
  if (state.busy) return;
  haptic();
  showError("");
  const body = readForm();
  if (overrideInterests) body.interests = overrideInterests;
  if (!state.coords && !body.place) {
    showError("Use your location or type a town or city first.");
    return;
  }
  setBusy(true);
  $("outing").hidden = true;

  try {
    const res = await fetch("/api/suggest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      showError(describeError(data));
      return;
    }
    renderResults(data);
  } catch {
    showError("Could not reach server. Saved outings remain available offline.");
  } finally {
    setBusy(false);
  }
}

function describeError(data) {
  const detail = data && data.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail.length) {
    return "Check form: " + detail.map((d) => d.msg).join(" ");
  }
  return "Something went wrong. Try again.";
}

$("plan-form").addEventListener("submit", (event) => {
  event.preventDefault();
  requestSuggestions();
});

const SURPRISE_THEMES = [
  ["hidden gem", "surprise", "curiosity"],
  ["peaceful escape", "views", "nature"],
  ["micro-adventure", "explore", "scenic"],
  ["quiet corner", "greenery", "fresh air"],
  ["scenic stroll", "water", "views"],
];

const surpriseBtn = $("surprise");
if (surpriseBtn) {
  surpriseBtn.addEventListener("click", () => {
    haptic(20);
    const pick = SURPRISE_THEMES[Math.floor(Math.random() * SURPRISE_THEMES.length)];
    requestSuggestions(pick);
  });
}

// ---------- Results Rendering & Environmental Insights ----------
function weatherLine(w) {
  if (!w) return "";
  const sentence = w.summary.charAt(0).toUpperCase() + w.summary.slice(1);
  return `${sentence}, ${Math.round(w.temperature_c)}°C (feels like ${Math.round(w.feels_like_c)}°C), ` +
    `${w.rain_chance_pct}% rain chance.`;
}

function renderResults(data) {
  const section = $("results");
  section.hidden = false;
  $("weather-line").textContent = weatherLine(data.weather);

  // Environmental insight badges: Sunset, Golden Hour, UV
  const sunsetBadge = $("sunset-badge");
  const uvBadge = $("uv-badge");
  if (data.weather) {
    if (data.weather.sunset) {
      sunsetBadge.hidden = false;
      sunsetBadge.textContent = data.weather.golden_hour
        ? `🌅 Golden Hour (Sunset ${data.weather.sunset})`
        : `🌅 Sunset ${data.weather.sunset}`;
    } else {
      sunsetBadge.hidden = true;
    }
    if (data.weather.uv_index !== null && data.weather.uv_index !== undefined) {
      uvBadge.hidden = false;
      const uv = Math.round(data.weather.uv_index);
      const desc = uv >= 6 ? "High (Wear SPF)" : (uv >= 3 ? "Moderate" : "Low");
      uvBadge.textContent = `☀️ UV ${uv} (${desc})`;
    } else {
      uvBadge.hidden = true;
    }
  }

  const notes = $("notes");
  notes.replaceChildren();
  for (const note of data.notes) {
    if (note.includes("Could not reach the local model") || note.includes("rule-based")) {
      notes.append(el("li", {}, "⚡ Curated by the Fast Smart Engine."));
    } else {
      notes.append(el("li", {}, note));
    }
  }
  if (data.engine === "llm" && data.model) {
    notes.append(el("li", {}, `Curated with ${data.model}.`));
  }

  const list = $("suggestions");
  list.replaceChildren();
  for (const s of data.suggestions) list.append(renderSuggestion(s));
  const heading = $("results-heading");
  if (heading) {
    heading.focus();
    heading.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderSuggestion(s) {
  const item = el("li", { className: "suggestion" });
  item.append(el("div", { className: "blaze", dataset: { effort: s.effort }, "aria-hidden": "true" }));

  const body = el("div");
  body.append(
    el("h3", {}, s.place_name),
    el("p", { className: "kind" }, CATEGORY_LABEL[s.category] || "Outdoor place"),
    el("p", {}, s.activity + "."),
    el("p", { className: "reason" }, s.reason)
  );
  body.append(
    el(
      "dl",
      { className: "facts" },
      el("div", {}, el("dt", {}, "Walk"), el("dd", {}, `${s.walk_minutes} min each way`)),
      el("div", {}, el("dt", {}, "Stay"), el("dd", {}, `${s.duration_minutes} min`)),
      el("div", {}, el("dt", {}, "Effort"), el("dd", {}, EFFORT_LABEL[s.effort]))
    )
  );

  const take = el("button", { type: "button", className: "primary" }, "Take this one");
  const skip = el("button", { type: "button", className: "secondary" }, "Skip");
  take.addEventListener("click", () => {
    haptic(20);
    chooseSuggestion(s, item);
  });
  skip.addEventListener("click", () => {
    haptic();
    sendFeedback(s, "skipped");
    item.remove();
  });
  body.append(el("div", { className: "actions" }, take, skip));
  item.append(body);
  return item;
}

// ---------- Interactive Leaflet Mini-Map Preview ----------
let leafletMap = null;
let routeGroup = null;

function renderOutingMap(userCoords, s) {
  if (typeof L === "undefined") return;
  const mapEl = $("outing-map");
  if (!mapEl) return;

  if (!leafletMap) {
    leafletMap = L.map("outing-map", {
      zoomControl: true,
      attributionControl: false,
    });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(leafletMap);
  }

  if (routeGroup) {
    routeGroup.clearLayers();
  } else {
    routeGroup = L.layerGroup().addTo(leafletMap);
  }

  const latlngs = [];
  if (userCoords && userCoords.lat && userCoords.lon) {
    const userMarker = L.circleMarker([userCoords.lat, userCoords.lon], {
      radius: 7,
      fillColor: "#2b6cde",
      color: "#ffffff",
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9,
    }).bindPopup("You are here");
    routeGroup.addLayer(userMarker);
    latlngs.push([userCoords.lat, userCoords.lon]);
  }

  const destMarker = L.circleMarker([s.lat, s.lon], {
    radius: 9,
    fillColor: "#1d4a44",
    color: "#e9b91e",
    weight: 3,
    opacity: 1,
    fillOpacity: 0.95,
  }).bindPopup(`<strong>${escapeHtml(s.place_name)}</strong><br>${escapeHtml(s.activity)}`);
  routeGroup.addLayer(destMarker);
  latlngs.push([s.lat, s.lon]);

  if (latlngs.length === 2) {
    const routeLine = L.polyline(latlngs, {
      color: "#1d4a44",
      dashArray: "5, 8",
      weight: 3,
      opacity: 0.85,
    });
    routeGroup.addLayer(routeLine);
    leafletMap.fitBounds(routeLine.getBounds(), { padding: [35, 35] });
  } else {
    leafletMap.setView([s.lat, s.lon], 15);
  }

  setTimeout(() => {
    if (leafletMap) leafletMap.invalidateSize();
  }, 300);
}

// ---------- Outing Plan Details ----------
function backByTime(s) {
  const minutes = 2 * s.walk_minutes + s.duration_minutes;
  return new Date(Date.now() + minutes * 60000).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function planText(s) {
  return (
    `Walk about ${s.walk_minutes} minutes to ${s.place_name}, stay about ${s.duration_minutes} minutes, ` +
    `then walk back. ${s.activity}. Be home by ${backByTime(s)}.`
  );
}

function chooseSuggestion(s, item) {
  state.current = s;
  for (const other of document.querySelectorAll(".suggestion.chosen")) other.classList.remove("chosen");
  item.classList.add("chosen");
  sendFeedback(s, "accepted");

  $("outing-plan").textContent = planText(s);
  $("outing-coords").textContent = `Coordinates: ${s.lat}, ${s.lon}`;
  $("outing-status").textContent = "";
  $("mark-done").disabled = false;

  // Direct navigation links
  const gmapsUrl = s.google_maps_url || `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}&travelmode=walking`;
  const amapsUrl = s.apple_maps_url || `https://maps.apple.com/?daddr=${s.lat},${s.lon}&dirflg=w`;
  $("nav-gmaps").href = gmapsUrl;
  $("nav-amaps").href = amapsUrl;
  $("nav-osm").href = s.osm_url;

  // Web Share API
  const shareBtn = $("share-card");
  if (shareBtn && typeof navigator !== "undefined" && navigator.share) {
    shareBtn.hidden = false;
  }

  $("outing").hidden = false;
  if ($("outing-empty-state")) $("outing-empty-state").hidden = true;
  const outingBadge = $("outing-nav-badge");
  if (outingBadge) outingBadge.hidden = false;

  renderOutingMap(state.coords, s);
  switchTab("outing");
}

// ---------- Outing Companion Fullscreen ("Put Phone Away" Mode) ----------
const companionOverlay = $("companion-overlay");
const companionPlace = $("companion-place");
const companionActivity = $("companion-activity");
const companionStayTimer = $("companion-stay-timer");
const companionTotalTimer = $("companion-total-timer");
const companionAlert = $("companion-alert");
const companionReturn = $("companion-return-time");
const closeCompanionBtn = $("close-companion");
const pauseCompanionBtn = $("companion-pause-btn");
const finishCompanionBtn = $("companion-finish-btn");
const startCompanionBtn = $("start-companion-btn");

function formatSeconds(sec) {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.floor(Math.max(0, sec) % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

async function startCompanionMode() {
  const s = state.current;
  if (!s) return;
  haptic(20);

  companionPlace.textContent = s.place_name;
  companionActivity.textContent = s.activity;
  companionReturn.textContent = backByTime(s);
  companionAlert.hidden = true;

  companionOverlay.hidden = false;
  companionOverlay.style.removeProperty("display");

  // Keep screen on if permitted
  try {
    if ("wakeLock" in navigator) {
      state.wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch {}

  let staySeconds = s.duration_minutes * 60;
  let totalSeconds = (2 * s.walk_minutes + s.duration_minutes) * 60;
  let alerted = false;

  companionStayTimer.textContent = formatSeconds(staySeconds);
  companionTotalTimer.textContent = formatSeconds(totalSeconds);

  if (state.activeCompanionTimer) clearInterval(state.activeCompanionTimer);

  state.activeCompanionTimer = setInterval(() => {
    totalSeconds -= 1;
    staySeconds -= 1;

    companionTotalTimer.textContent = formatSeconds(totalSeconds);
    companionStayTimer.textContent = formatSeconds(staySeconds);

    // Alert when stay time ends: time to walk back!
    if (staySeconds <= 0 && !alerted) {
      alerted = true;
      companionAlert.hidden = false;
      playGentleChime();
      haptic([300, 150, 300, 150, 500]);
    }

    if (totalSeconds <= 0) {
      clearInterval(state.activeCompanionTimer);
    }
  }, 1000);
}

function stopCompanionMode() {
  if (state.activeCompanionTimer) {
    clearInterval(state.activeCompanionTimer);
    state.activeCompanionTimer = null;
  }
  if (state.wakeLock) {
    try { state.wakeLock.release(); } catch {}
    state.wakeLock = null;
  }
  companionOverlay.hidden = true;
  companionOverlay.style.setProperty("display", "none", "important");
}

if (startCompanionBtn) startCompanionBtn.addEventListener("click", startCompanionMode);
if (closeCompanionBtn) closeCompanionBtn.addEventListener("click", stopCompanionMode);
if (pauseCompanionBtn) pauseCompanionBtn.addEventListener("click", stopCompanionMode);
if (finishCompanionBtn) {
  finishCompanionBtn.addEventListener("click", () => {
    stopCompanionMode();
    openJournalDialog();
  });
}

// ---------- Calendar Integration & Social Share ----------
function blockGoogleCalendar(s) {
  const start = new Date();
  const durMin = 2 * s.walk_minutes + s.duration_minutes;
  const end = new Date(start.getTime() + durMin * 60000);

  const fmt = (d) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");
  const title = encodeURIComponent(`Outdoor Break: ${s.place_name}`);
  const details = encodeURIComponent(
    `${planText(s)}\n\nCoordinates: ${s.lat}, ${s.lon}\nMap: ${s.osm_url}`
  );
  const loc = encodeURIComponent(s.place_name);
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${loc}`;
  window.open(url, "_blank");
}

function downloadIcsFile(s) {
  const start = new Date();
  const durMin = 2 * s.walk_minutes + s.duration_minutes;
  const end = new Date(start.getTime() + durMin * 60000);
  const fmt = (d) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Touch Grass Planner//EN",
    "BEGIN:VEVENT",
    `SUMMARY:Outdoor Break: ${s.place_name}`,
    `DESCRIPTION:${planText(s)}`,
    `LOCATION:${s.place_name}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = el("a", { href: url, download: `outdoor-break-${slug(s.place_name)}.ics` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("outing-status").textContent = ".ics calendar file downloaded.";
}

function inviteFriendWalk(s) {
  const totalMin = 2 * s.walk_minutes + s.duration_minutes;
  const returnTime = backByTime(s);
  const text = `Hey! Taking a ${totalMin}-minute outdoor break to walk to ${s.place_name} (back by ${returnTime}). Want to join me? ${s.osm_url}`;
  if (navigator.share) {
    navigator
      .share({
        title: `Walk to ${s.place_name}`,
        text: text,
        url: s.osm_url,
      })
      .catch(() => {});
  } else {
    navigator.clipboard.writeText(text).then(() => {
      $("outing-status").textContent = "Invite message copied to clipboard!";
    });
  }
}

$("block-gcal").addEventListener("click", () => {
  if (state.current) blockGoogleCalendar(state.current);
});
$("download-ics").addEventListener("click", () => {
  if (state.current) downloadIcsFile(state.current);
});
$("walk-with-me").addEventListener("click", () => {
  if (state.current) inviteFriendWalk(state.current);
});

// ---------- Digital Field Journal Dialog ----------
const journalDialog = $("journal-dialog");
const journalForm = $("journal-form");
const journalNote = $("journal-note");
const journalPhotoInput = $("journal-photo-input");
const photoPreviewWrap = $("photo-preview-wrap");
const photoPreview = $("photo-preview");
const removePhotoBtn = $("remove-photo");
const closeJournalBtn = $("close-journal");

function openJournalDialog() {
  if (!state.current) return;
  haptic(20);
  state.selectedPhotoData = null;
  journalNote.value = "";
  journalPhotoInput.value = "";
  photoPreviewWrap.hidden = true;
  photoPreview.src = "";

  if (journalDialog.showModal) {
    journalDialog.showModal();
  } else {
    journalDialog.setAttribute("open", "");
  }
}

if (closeJournalBtn) {
  closeJournalBtn.addEventListener("click", () => {
    if (journalDialog.close) journalDialog.close();
    else journalDialog.removeAttribute("open");
  });
}

// Compress attached photo to clean local base64 thumbnail
journalPhotoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxDim = 240;
      let w = img.width, h = img.height;
      if (w > h) {
        if (w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
      } else {
        if (h > maxDim) { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      state.selectedPhotoData = canvas.toDataURL("image/jpeg", 0.7);
      photoPreview.src = state.selectedPhotoData;
      photoPreviewWrap.hidden = false;
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

removePhotoBtn.addEventListener("click", () => {
  state.selectedPhotoData = null;
  journalPhotoInput.value = "";
  photoPreviewWrap.hidden = true;
});

journalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  haptic(25);
  const s = state.current;
  if (!s) return;

  const mood = (document.querySelector('input[name="mood"]:checked') || {}).value || "🌿 Refreshing";
  const note = journalNote.value.trim();
  const photo = state.selectedPhotoData;

  logCompletedHabit(s, mood, note, photo);
  sendFeedback(s, "done");

  if (journalDialog.close) journalDialog.close();
  else journalDialog.removeAttribute("open");

  $("mark-done").disabled = true;
  $("outing-status").innerHTML = 'Field entry logged! Your streak is growing. <button type="button" id="view-journal-link" class="back-link-btn" style="margin-left:0.5rem;">View Journal →</button>';
  const viewJournalLink = $("view-journal-link");
  if (viewJournalLink) {
    viewJournalLink.addEventListener("click", () => switchTab("journal"));
  }
  renderFieldJournalList();
});

$("mark-done").addEventListener("click", () => {
  openJournalDialog();
});

// ---------- Outing Card HTML & Download ----------
function buildCardHtml(s) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Outing: ${escapeHtml(s.place_name)}</title>
<style>
body{font-family:system-ui,-apple-system,Segoe UI,Arial,sans-serif;margin:0;padding:1.5rem;background:#edf2ee;color:#15262b;line-height:1.5;font-size:1.125rem}
main{max-width:32rem;margin:0 auto;border:2px solid #15262b;border-radius:8px;background:#fff;padding:1.25rem}
h1{margin:0 0 .5rem;font-size:1.5rem}
.blaze{display:inline-block;width:.75rem;height:1.75rem;border:2px solid #15262b;border-radius:2px;vertical-align:middle;margin-right:.5rem;background:${{ easy: "#2b6cde", moderate: "#e9b91e", active: "#cf3f2e" }[s.effort] || "#2b6cde"}}
small{color:#4a5f66}
</style></head><body><main>
<h1><span class="blaze"></span>${escapeHtml(s.place_name)}</h1>
<p>${escapeHtml(planText(s))}</p>
<p><small>Why: ${escapeHtml(s.reason)}</small></p>
<p><small>Coordinates: ${escapeHtml(s.lat)}, ${escapeHtml(s.lon)}<br>Map: <a href="${escapeHtml(s.osm_url)}">${escapeHtml(s.osm_url)}</a></small></p>
</main></body></html>`;
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "outing";
}

$("save-card").addEventListener("click", () => {
  haptic();
  const s = state.current;
  if (!s) return;
  const blob = new Blob([buildCardHtml(s)], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = el("a", { href: url, download: `outing-${slug(s.place_name)}.html` });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("outing-status").textContent = "Card saved to device. Open anytime offline.";
});

const shareBtn = $("share-card");
if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    haptic();
    const s = state.current;
    if (!s) return;
    const text = `${planText(s)}\nMap: ${s.osm_url}`;
    try {
      await navigator.share({
        title: `Touch Grass Outing: ${s.place_name}`,
        text: text,
        url: s.osm_url,
      });
      $("outing-status").textContent = "Outing plan shared.";
    } catch {}
  });
}

// ---------- Feedback & History ----------
function sendFeedback(s, action) {
  fetch("/api/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      place_id: s.place_id,
      place_name: s.place_name,
      category: s.category,
      action,
      effort: s.effort,
      duration_minutes: s.duration_minutes,
    }),
  }).catch(() => {});
}

async function renderFieldJournalList() {
  const list = $("history-list");
  const empty = $("history-empty");
  const localEntries = getJournalEntries();

  list.replaceChildren();

  if (localEntries.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  for (const item of localEntries) {
    const li = el("li", { className: "history-item" });
    const topRow = el("div", { className: "history-entry-top" });
    topRow.append(
      el("strong", {}, item.place_name),
      el("span", { className: "history-mood-badge" }, item.mood || "🌿 Completed")
    );
    li.append(topRow);

    li.append(
      el(
        "div",
        { className: "history-meta" },
        `${item.date} • ${item.minutes}m outdoor break`
      )
    );

    if (item.note) {
      li.append(el("p", { className: "history-note-text" }, `“${item.note}”`));
    }

    if (item.photoUrl) {
      const img = el("img", {
        src: item.photoUrl,
        alt: "Outing photo",
        className: "history-photo-thumb",
      });
      li.append(img);
    }
    list.append(li);
  }
}

$("clear-history").addEventListener("click", async () => {
  haptic();
  try {
    await fetch("/api/history", { method: "DELETE" });
  } catch {}
  localStorage.removeItem("tg_journal_entries");
  localStorage.removeItem("tg_habit_data");
  renderHabits();
  renderFieldJournalList();
});

// Check URL search parameters (from PWA shortcuts or share links)
function checkUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const minutes = params.get("minutes");
  if (minutes) setMinutes(minutes);
  const surprise = params.get("surprise");
  if (surprise === "true") {
    setTimeout(() => {
      if (surpriseBtn) surpriseBtn.click();
    }, 400);
  }
}

checkHealth();
renderHabits();
renderFieldJournalList();
checkUrlParams();
