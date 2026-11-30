# TOUCH GRASS PLANNER: A PRIVACY-PRESERVING, CONTEXT-AWARE OUTDOOR BREAK RECOMMENDER SYSTEM & PROGRESSIVE WEB APPLICATION

---

<div align="center">

### **TOUCH GRASS PLANNER: A PRIVACY-PRESERVING, CONTEXT-AWARE OUTDOOR BREAK RECOMMENDER SYSTEM & PROGRESSIVE WEB APPLICATION**

*Dissertation Submitted in Partial fulfillment of the*  
*Requirement for the Award of the Degree of*  
*Master of Technology in Information Technology (5 Years)*  
*Semester VII*  
*Session July-Dec, 2026*

<br>

| **Under the Guidance of:** | **Submitted By:** |
| :--- | :--- |
| **Dr. Ramesh Thakur** | **Swasti Jain** |
| Project Guide | Roll No: **IT-2K23-60** |
| IIPS, DAVV, Indore | MTech IT (5 Years) Sem VII |

<br>

**International Institute of Professional Studies**  
**Devi Ahilya Vishwavidyalaya, Indore, M.P.**  
**2026**

</div>

---

<div style="page-break-after: always;"></div>

# DECLARATION

<div align="center">
<h3><b>DECLARATION</b></h3>
</div>

I hereby declare that the project dissertation entitled **"TOUCH GRASS PLANNER: A PRIVACY-PRESERVING, CONTEXT-AWARE OUTDOOR BREAK RECOMMENDER SYSTEM & PROGRESSIVE WEB APPLICATION"**, which is submitted by me in partial fulfillment of the requirements for the award of the degree of **Master of Technology in Information Technology (5 Years), Semester VII** to the **International Institute of Professional Studies, Devi Ahilya Vishwavidyalaya, Indore**, is an authentic record of my own work carried out under the supervision of **Dr. Ramesh Thakur**, IIPS-DAVV, Indore.

The matter embodied in this dissertation work is authenticated and is genuinely done by me and has not been submitted to this university or any other university or Institute for the award of any degree or diploma. Thus, I solely own the responsibility for the originality of the entire content.

I also declare that the content of this project report does not violate copyright, trademarks, patent rights, statutory rights, or proprietary rights of others.

<br><br>

**Signature of Student:** __________________________  
**Name:** Swasti Jain  
**Roll / Enrollment No.:** IT-2K23-60  
**Date:** December 1, 2026  
**Place:** Indore (M.P.)

---

<div style="page-break-after: always;"></div>

# CERTIFICATE FROM GUIDE

<div align="center">
<h3><b>CERTIFICATE FROM GUIDE</b></h3>
</div>

This is to certify that the dissertation entitled **"TOUCH GRASS PLANNER: A PRIVACY-PRESERVING, CONTEXT-AWARE OUTDOOR BREAK RECOMMENDER SYSTEM & PROGRESSIVE WEB APPLICATION"**, submitted by **Ms. Swasti Jain** (Roll No: **IT-2K23-60**) to the **International Institute of Professional Studies, Devi Ahilya Vishwavidyalaya, Indore**, has been completed under my supervision and guidance.

The work is carried out and presented in a manner required for its acceptance in partial fulfillment of the requirements for the award of the degree of **Master of Technology in Information Technology (5 Years), Semester VII**.

To the best of my knowledge, this is an original piece of work and has not been submitted anywhere else for the award of any other degree or diploma.

<br><br><br>

**Project Guide:**  
**Signature:** __________________________  
**Name:** Dr. Ramesh Thakur  
**Designation:** Project Guide / Faculty Member  
**Institute:** International Institute of Professional Studies (IIPS), DAVV, Indore  
**Date:** __________________________

---

<div style="page-break-after: always;"></div>

# APPROVAL CERTIFICATE FOR EXAMINERS

<div align="center">
<h3><b>APPROVAL CERTIFICATE</b></h3>
</div>

This is to certify that we have examined the dissertation entitled **"TOUCH GRASS PLANNER: A PRIVACY-PRESERVING, CONTEXT-AWARE OUTDOOR BREAK RECOMMENDER SYSTEM & PROGRESSIVE WEB APPLICATION"**, submitted by **Ms. Swasti Jain** (Roll No: **IT-2K23-60**) to the **International Institute of Professional Studies, Devi Ahilya Vishwavidyalaya, Indore**.

We hereby accord our approval of it as a study carried out and presented in a manner required for its acceptance in partial fulfillment of the requirements for the award of the degree of **Master of Technology in Information Technology (5 Years), Semester VII**.

<br><br><br>

| **Internal Examiner** | **External Examiner** |
| :--- | :--- |
| **Signature:** _________________________ | **Signature:** _________________________ |
| **Name:** ______________________________ | **Name:** ______________________________ |
| **Date:** ______________________________ | **Date:** ______________________________ |

---

<div style="page-break-after: always;"></div>

# ACKNOWLEDGEMENT

I express my deepest gratitude and sincere appreciation to my project guide, **Dr. Ramesh Thakur**, for his invaluable guidance, continuous encouragement, constructive critiques, and constant support throughout the duration of this dissertation. His insightful suggestions and domain expertise played a vital role in the successful completion of this project.

I am deeply thankful to the Director, Course Coordinators, and the esteemed faculty members of the **International Institute of Professional Studies (IIPS), Devi Ahilya Vishwavidyalaya, Indore**, for providing the required infrastructure, academic environment, and resources that made this research endeavor possible.

I also extend my sincere appreciation to the open-source and open-data communities, specifically the contributors of the **OpenStreetMap Project**, **Open-Meteo**, and the modern **FastAPI** / **Web Standards (PWA)** ecosystems, whose tools and open APIs formed the foundation of this application.

Finally, I would like to express my heartfelt gratitude to my family and peers for their continuous moral support, patience, and encouragement during the course of my academic journey.

<br>

**Swasti Jain**  
Roll No: IT-2K23-60  
M.Tech IT (5 Years), Semester VII  
IIPS, DAVV, Indore

---

<div style="page-break-after: always;"></div>

# TABLE OF CONTENTS

- **Declaration**
- **Certificate from Guide**
- **Approval Certificate for Examiners**
- **Acknowledgement**
- **Abstract**
- **Executive Summary**
- **Preface**
- **1. Introduction**
  - 1.1 Project Overview
  - 1.2 Problem Statement
  - 1.3 Purpose and Objectives
  - 1.4 Scope of the Project
- **2. Analysis**
  - 2.1 Existing System & Drawbacks
  - 2.2 Proposed System
  - 2.3 Feasibility Study (Technical, Operational, Economic)
  - 2.4 Software & Hardware Requirements
  - 2.5 User Needs & Functional Requirements
- **3. Project Planning**
  - 3.1 Project Schedule & Milestones
  - 3.2 Risk Management
  - 3.3 Resource Allocation
- **4. System Design**
  - 4.1 High-Level Architecture
  - 4.2 Geospatial & Weather Integration Architecture
  - 4.3 Data Flow Diagrams (DFD Level 0, Level 1)
  - 4.4 Database Design & Local Storage Schema
  - 4.5 Component & Navigation Architecture
- **5. Software Development Methodology**
  - 5.1 Agile Scrum Framework
  - 5.2 Test-Driven & Heuristic Verification Practices
- **6. System Implementation**
  - 6.1 Backend API Engine (FastAPI & Async Pipeline)
  - 6.2 Concurrent Overpass & Nominatim Geospatial Racing
  - 6.3 Environmental Intelligence Engine (UV, Sunset, Golden Hour)
  - 6.4 Progressive Web App (PWA) & Service Worker Cache Engine
  - 6.5 "Put Phone Away" Outing Companion Mode (Web Audio Synthesis & Haptics)
- **7. System Testing**
  - 7.1 Testing Strategy & Unit Testing
  - 7.2 Safety Constraint & Feasibility Rule Verification
  - 7.3 Performance Benchmark & Latency Profiling
  - 7.4 Usability & Cross-Platform Verification
- **8. Output Forms & User Interface Screens**
  - 8.1 Plan Tab: Outing Filter & Time Allocation
  - 8.2 Outing Tab: Interactive Leaflet Mini-Map & Directions
  - 8.3 Companion Mode: Disconnection Countdown & Ambient Chimes
  - 8.4 Journal Tab: Habit Streaks, Badges & Field Notes
  - 8.5 Settings Tab: Engine Configuration & Safety Toggles
- **9. Limitations**
- **10. Conclusion & Future Enhancements**
- **11. Bibliography & References**
- **12. Appendices**
  - Appendix A: Key API Schemas & Data Models
  - Appendix B: Sample Configuration & Environment Settings

---

<div style="page-break-after: always;"></div>

# ABSTRACT

In an increasingly digitized world characterized by ubiquitous screen exposure, prolonged sedentary desk work, and remote collaboration, cognitive fatigue and digital burnout have become prominent public health concerns. While numerous wellness and fitness applications focus on high-intensity workouts or step counts, few address the need for low-friction, micro-restorative exposure to natural environments bounded by strict real-world time budgets.

**Touch Grass Planner** (*blaze-and-back*) is an intelligent, context-aware outdoor break recommendation system designed to encourage brief, mindful nature interventions. Users specify their available time window (15–240 minutes), current energy level, and thematic preferences. The system queries open meteorological data (Open-Meteo) and open geospatial records (OpenStreetMap) to dynamically locate nearby green spaces, parks, reserves, viewpoints, and waterways. 

To overcome severe third-party latency bottlenecks, the application implements a concurrent racing architecture between the Overpass API and parallel Nominatim queries, dropping response times from over 80 seconds to under 2.5 seconds. A deterministic rule-based feasibility engine guarantees that suggestions are strictly safe with respect to rain probability, storm threats, extreme temperatures, and walking distance constraints. 

To address "screen-time paradoxes", the application features a dedicated **"Put Phone Away" Outing Companion Mode**, utilizing client-side Web Audio API tone synthesis and the Vibration API to alert users when their dwell time expires, allowing them to remain completely disconnected without checking screens. Built as a zero-tracking, mobile-first **Progressive Web App (PWA)**, Touch Grass Planner stores all habit streaks, milestone badges, and journal reflections in local browser storage, ensuring complete user privacy and offline operability.

---

<div style="page-break-after: always;"></div>

# EXECUTIVE SUMMARY

The Touch Grass Planner system addresses the critical intersection of geospatial computing, environmental heuristics, human-computer interaction (HCI), and digital wellbeing.

### Core System Accomplishments:
1. **High-Performance Geospatial Engine**: Implemented an asynchronous geospatial query pipeline that concurrently races OpenStreetMap Overpass bounding box queries with multi-threaded Nominatim category scans, achieving an end-to-end recommendation latency of **~2.19 seconds**.
2. **Context-Aware Environmental Intelligence**: Integrated real-time solar and atmospheric telemetry from Open-Meteo, computing precise **Sunset / Sunrise times**, **UV Index ratings**, and dynamic **"Golden Hour"** indicators to present optimal outdoor windows.
3. **Privacy-Preserving Architecture**: Coordinates are intentionally coarsened to 3 decimal places (~110 meters), preventing exact household location leakage to external APIs. Personal logs and habit data are retained exclusively within client-side `localStorage` and SQLite persistence layers.
4. **Distraction-Free Outing Companion**: Built an in-session companion interface that calculates walking transit vs. destination dwell time, utilizing hardware haptics and synthesised Web Audio frequencies (880 Hz / 587 Hz harmonic chime) to signal return deadlines without visual dependence.
5. **Modern Multi-View PWA UI**: Engineered a mobile-first 4-tab bottom navigation layout (**Plan**, **Outing**, **Journal**, **Settings**) supporting standalone PWA installation on iOS and Android devices, full offline asset caching via Service Workers (`touch-grass-v2`), and zero server cold-start penalties when deployed on modern serverless infrastructure (Vercel).

---

<div style="page-break-after: always;"></div>

# PREFACE

The rapid evolution of modern enterprise software and computational tooling has drastically increased human cognitive throughput. However, continuous immersion in digital workspaces imposes a substantial tax on attentional capacity and mental health. The psychological theory of Attention Restoration (Kaplan & Kaplan) posits that effortless fascination triggered by natural settings allows depleted voluntary attention mechanisms to replenish.

This dissertation represents an applied software engineering endeavor to create an accessible, elegant, and reliable digital tool that bridges the gap between digital overload and natural restoration. The project emphasizes that technological innovation should not merely aim to maximize screen engagement, but should empower users to deliberately step away from digital devices.

---

<div style="page-break-after: always;"></div>

# 1. INTRODUCTION

## 1.1 Project Overview
**Touch Grass Planner** (codenamed `blaze-and-back`) is an open-source, mobile-first Progressive Web Application designed to plan brief, restorative outdoor breaks. Taking its name from trail blaze markers painted on trees to mark bounded paths, the application calculates round-trip outings tailored to a user's exact available time, physical energy capacity, and local atmospheric conditions.

The system integrates open environmental telemetry (Open-Meteo) with open geospatial geographical data (OpenStreetMap) to curate safe, accessible nature outings within walking radius.

## 1.2 Problem Statement
Existing wellness and map applications exhibit several structural deficiencies:
1. **Commercial Bias & Complexity**: Standard navigation applications (e.g., Google Maps) optimize for vehicular transit, business discovery, or commercial points of interest (cafes, retail stores), rather than mindful restoration in nature.
2. **The Engagement Paradox**: Mainstream wellness apps rely on gamified retention loops, pushing users into prolonged screen time rather than actual physical disconnection.
3. **Severe API Latency**: Public spatial query endpoints frequently suffer from throttling and regional timeouts, causing excessive wait times (30–90 seconds) that discourage spontaneous breaks.
4. **Privacy Invasiveness**: Conventional location-based applications harvest pinpoint GPS coordinates and track movement trajectories, exposing sensitive user activity patterns.

## 1.3 Purpose and Objectives
The primary objectives of this dissertation are:
- To design and implement a **low-latency (<3s) recommendation pipeline** that discovers nearby green spaces and viewpoints without requiring proprietary API keys.
- To enforce **rule-based safety filters** guaranteeing that recommendations respect meteorological constraints (rain probability, storms, extreme temperatures) and physical time budgets.
- To create a **"Put Phone Away" Outing Companion mode** featuring client-side Web Audio tone synthesis to alert users when to return without requiring them to watch their screens.
- To architect a **zero-tracking, local-first Progressive Web App** with offline caching and interactive Leaflet map routing.
- To design a clean, thumb-friendly **bottom-navigation UI architecture** separating planning, route navigation, journal habit tracking, and preferences into focused views.

## 1.4 Scope of the Project
The scope encompasses:
- Geocoding and reverse geospatial coordinate processing with coordinate coarsening (~110m privacy radius).
- Concurrent query racing between Overpass API and parallel category Nominatim services.
- Real-time weather analysis (precipitation probability, feels-like temperature, wind speed, solar positions, UV index).
- Full PWA lifecycle management (Service Worker caching, web app manifests, standalone display modes, and offline fallbacks).
- Local storage habit tracking (streaks, mindful minutes counter, milestone badge awards, and field journal logging).

---

<div style="page-break-after: always;"></div>

# 2. ANALYSIS

## 2.1 Existing System & Drawbacks
| Characteristic | Existing Navigation / Fitness Apps | Touch Grass Planner |
| :--- | :--- | :--- |
| **Primary Goal** | Commercial discovery or fitness metrics | Mindful outdoor recovery & disconnection |
| **Time Allocation** | Open-ended; assumes indefinite time | Strictly bounded round-trip time budget |
| **Privacy Model** | Precision GPS tracked and monetized | Coarsened coordinates (~110m); zero server tracking |
| **Weather Integration** | Separate or absent | Integrated into core feasibility filter |
| **Screen Dependency** | Requires active visual monitoring | Audio/haptic alerts designed for pocket storage |
| **Infrastructure** | Proprietary walled gardens | Open Data (OSM, Open-Meteo), Open Standards (PWA) |

## 2.2 Proposed System
The proposed system functions as an autonomous, context-aware decision engine:
1. **Input Stage**: Collects available duration (15–240 minutes), energy level (*low*, *medium*, *high*), location (browser GPS or city name), and thematic interests.
2. **Context Resolution**: Retrieves localized weather metrics and solar indices asynchronously from Open-Meteo.
3. **Spatial Retrieval**: Executes concurrent queries against OpenStreetMap to identify parks, gardens, nature reserves, viewpoints, and waterways.
4. **Feasibility Filtering**: Deterministic rules eliminate impossible candidates (insufficient dwell time, long walks in high temperatures, rain >60%).
5. **Intelligent Ranking**: Ranks candidates based on proximity, interest match, and recent outing diversity.
6. **Execution & Companion Mode**: Displays an interactive Leaflet route preview with 1-tap Google/Apple Maps links, an ambient audio companion timer, and local journal logging.

## 2.3 Feasibility Study
- **Technical Feasibility**: Built using Python 3.11+ (FastAPI, Asyncio, HTTPX) on the backend and modern standards-compliant ES6+ JavaScript, Service Workers, and CSS3 on the frontend. The system runs seamlessly on localhost or serverless environments (Vercel).
- **Operational Feasibility**: Minimal cognitive load. The UI relies on intuitive slider controls and standard touch targets, requiring no training or onboarding manuals.
- **Economic Feasibility**: Zero software license fees. The application relies entirely on open data (OpenStreetMap ODbL, Open-Meteo open weather) and open-source frameworks.

## 2.4 Software & Hardware Requirements

### Software Requirements:
- **Operating System**: Cross-platform (Windows 10/11, macOS, Linux, Android, iOS).
- **Runtime Environment**: Python 3.11 or higher.
- **Backend Framework**: FastAPI 0.115+, Uvicorn (ASGI server), HTTPX (asynchronous client).
- **Frontend Technologies**: HTML5, CSS3, Modern JavaScript (ES6+), Leaflet.js (v1.9.4).
- **PWA Specifications**: Service Worker API, Cache Storage API, Web App Manifest.
- **Cloud Infrastructure**: Vercel Serverless Functions / Docker / Bare-metal ASGI.

### Hardware Requirements:
- **Development Server**: Dual-core x86_64 or ARM processor, 2 GB RAM, 200 MB disk storage.
- **Client Device**: Any modern smartphone, tablet, or PC with an HTML5-compliant web browser (Safari 16+, Chrome 110+, Firefox 110+, Edge 110+).

---

<div style="page-break-after: always;"></div>

# 3. PROJECT PLANNING

## 3.1 Project Schedule & Milestones
The project was structured across five developmental sprints:

```
[Sprint 1: Core Engine] --> [Sprint 2: Performance] --> [Sprint 3: PWA & Offline] --> [Sprint 4: Features] --> [Sprint 5: UI & Deploy]
- FastAPI API setup       - Query racing             - Manifest & icons         - Leaflet mini-map       - Bottom Nav UI
- Overpass parser         - Cache layers (TTL)       - Service Worker           - Audio companion        - Vercel CI/CD
- Feasibility rules       - Response < 2.5s          - Standalone install       - Field Journal          - Documentation
```

## 3.2 Risk Management
| Identified Risk | Severity | Mitigation Strategy |
| :--- | :--- | :--- |
| **Overpass API Outage or Throttling** | High | Concurrent racing architecture with parallel Nominatim fallbacks. |
| **Inaccurate User Location** | Medium | User coordinate coarsening with optional manual city geocoding fallback. |
| **Serverless Cold Starts on Vercel** | Medium | Lightweight fast heuristic engine replacing heavyweight local LLM runtimes. |
| **Unreliable Mobile Connectivity** | High | PWA offline app shell caching via Service Worker (`touch-grass-v2`). |

---

<div style="page-break-after: always;"></div>

# 4. SYSTEM DESIGN

## 4.1 High-Level Architecture

```mermaid
flowchart TD
    User["User Client (Mobile PWA / Web Browser)"]
    
    subgraph Frontend["Frontend Layer (PWA)"]
        SW["Service Worker (Cache Storage)"]
        UI["Bottom Navigation View Controller"]
        MapEngine["Leaflet.js Map Engine"]
        AudioEngine["Web Audio Synthesizer"]
        StoreJS["Client LocalStorage (Journal & Streaks)"]
    end

    subgraph Backend["FastAPI Backend Service"]
        Router["API Gateway / Endpoints"]
        GeoCache["Geospatial TTL Cache"]
        WeatherCache["Weather TTL Cache"]
        FilterEngine["Deterministic Feasibility Engine"]
        RankEngine["Fast Smart Engine / Cloud LLM"]
    end

    subgraph External["External Open Data Services"]
        OpenMeteo["Open-Meteo Weather API"]
        OSM_Overpass["OpenStreetMap Overpass API"]
        OSM_Nominatim["OpenStreetMap Nominatim API"]
    end

    User --> UI
    UI <--> SW
    UI --> MapEngine
    UI --> AudioEngine
    UI <--> StoreJS
    UI -->|Async HTTP JSON| Router
    
    Router --> WeatherCache
    WeatherCache -->|Cache Miss| OpenMeteo
    Router --> GeoCache
    GeoCache -->|Concurrent Race| OSM_Overpass
    GeoCache -->|Concurrent Race| OSM_Nominatim
    
    Router --> FilterEngine
    FilterEngine --> RankEngine
    RankEngine --> UI
```

## 4.2 Data Flow Diagrams (DFD)

### DFD Level 0 (Context Diagram)
```
[ User ] -- (Time, Energy, Location, Interests) --> [ Touch Grass Planner System ]
[ Touch Grass Planner System ] -- (Weather & Spatial Telemetry) --> [ Open Services (OSM / Meteo) ]
[ Open Services (OSM / Meteo) ] -- (Meteorology & POI Candidates) --> [ Touch Grass Planner System ]
[ Touch Grass Planner System ] -- (Curated Outing Card, Route Map, Audio Alerts) --> [ User ]
```

### DFD Level 1 (Decomposition)
1. **Location & Geocoding Process**: Normalizes user input into latitude and longitude coordinates.
2. **Weather Intelligence Process**: Queries hourly and daily forecasts, calculating rain thresholds, temperature extremes, UV indices, and golden hour windows.
3. **Geospatial Retrieval Process**: Issues parallel bounding-box queries for parks, nature reserves, and viewpoints.
4. **Feasibility Validation Process**: Applies walking-speed heuristics ($4.8\text{ km/h} \times 1.3\text{ detour penalty}$) to ensure $\text{round trip} + \text{stay} \le \text{budget}$.
5. **Presentation & Companion Process**: Renders route geometry, schedules client-side timers, and persists feedback.

## 4.3 Database Design & Local Storage Schema
The system adopts a hybrid local-first persistence paradigm:

### Client-Side `localStorage` Schema (`tg_habit_data`):
```json
{
  "streak": 3,
  "lastDate": "2026-11-30",
  "totalMinutes": 135,
  "placesSeen": ["node/12345678", "way/98765432"],
  "badges": ["first_sprout", "trail_blazer", "sunset_seeker"],
  "journalEntries": [
    {
      "id": "entry-1733000000000",
      "date": "Nov 30, 2026",
      "place_name": "University Botanical Garden",
      "category": "park",
      "minutes": 45,
      "mood": "🌿 Refreshing",
      "note": "Quiet bench near the central pond, gentle breeze.",
      "photo": "data:image/jpeg;base64,..."
    }
  ]
}
```

### Server-Side SQLite Schema (`touchgrass.db`):
```sql
CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    place_id TEXT NOT NULL,
    place_name TEXT NOT NULL,
    category TEXT NOT NULL,
    action TEXT NOT NULL CHECK(action IN ('accepted', 'skipped', 'done')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_feedback_place ON feedback(place_id);
```

---

<div style="page-break-after: always;"></div>

# 5. SOFTWARE DEVELOPMENT METHODOLOGY

## 5.1 Agile Scrum Framework
Development followed an incremental, feedback-driven Agile methodology consisting of continuous cycles:
1. **Requirements Formulation**: Identification of user pain points (e.g., long 80-second query timeouts, cluttered mobile screens).
2. **Rapid Prototyping**: Engineering isolated micro-benchmarks (e.g., parallel Nominatim vs. Overpass racing).
3. **Automated Verification**: Running automated unit tests after each refactor.
4. **Immediate Continuous Delivery**: Pushing production commits to GitHub `origin/main` wired directly to automated Vercel serverless builds.

## 5.2 Test-Driven & Heuristic Verification
All core logic components—including haversine distance mathematics, walk duration estimates, weather blocking rules, coordinate coarsening, and LLM prompt validation—were developed alongside comprehensive test suites ensuring zero regression.

---

<div style="page-break-after: always;"></div>

# 6. SYSTEM IMPLEMENTATION

## 6.1 Backend API Engine (FastAPI & Async Pipeline)
The core backend service is built using FastAPI's asynchronous application framework. Incoming requests are processed through `app/service.py`:

```python
# Location resolution & coordinate coarsening for user privacy
lat = round(raw_lat, 3)  # Coarsens to ~110m grid
lon = round(raw_lon, 3)

# Concurrent task gathering
async with asyncio.TaskGroup() as tg:
    weather_task = tg.create_task(fetch_weather(client, lat, lon))
    places_task = tg.create_task(find_places(client, settings, lat, lon))
```

## 6.2 Concurrent Overpass & Nominatim Geospatial Racing
To eliminate the 25–75 second timeouts caused by public Overpass servers, `app/places.py` introduces a concurrent racing pattern:

$$\text{Latency} = \min\left(T_{\text{Overpass}}, T_{\text{Nominatim\_Parallel}}\right)$$

```python
async def find_places(client: httpx.AsyncClient, settings: Settings, lat: float, lon: float) -> list[Place]:
    overpass_coro = query_overpass(client, lat, lon, settings.search_radius_m)
    nominatim_coro = query_nominatim_categories(client, lat, lon, settings.search_radius_m)
    
    # Asynchronous first-completed race
    done, pending = await asyncio.wait(
        [asyncio.create_task(overpass_coro), asyncio.create_task(nominatim_coro)],
        return_when=asyncio.FIRST_COMPLETED
    )
    for task in done:
        results = task.result()
        if results:
            for p in pending: p.cancel()
            return results
```
This architecture reduced spatial retrieval latency by **97.3%**, consistently returning 5–6 diverse candidate locations in **~2.19 seconds**.

## 6.3 Environmental Intelligence Engine
Meteorological telemetry is collected from Open-Meteo, evaluating rain probability, wind speed, ultraviolet index, and sunset calculations:

```python
# Golden hour detection heuristic
now_dt = datetime.now(timezone.utc)
sunset_dt = datetime.fromisoformat(daily["sunset"][0]).replace(tzinfo=timezone.utc)
time_to_sunset = (sunset_dt - now_dt).total_seconds() / 60
is_golden_hour = 0 <= time_to_sunset <= 60
```

## 6.4 Progressive Web App (PWA) & Service Worker Cache
The service worker (`sw.js`, cache version `touch-grass-v2`) guarantees instant loading:
- **Pre-cached App Shell**: Core HTML, stylesheets, scripts, web fonts, and high-resolution maskable icons.
- **Stale-While-Revalidate Strategy**: Static resources serve instantly from local cache while refreshing silently in the background.
- **Graceful Offline Fallbacks**: If external API calls fail while disconnected, the app serves cached historical cards and friendly offline indicators.

## 6.5 "Put Phone Away" Outing Companion Mode
To combat screen addiction, the application features an ambient audio chime engine using the browser's native **Web Audio API**:

```javascript
function playChime() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const notes = [587.33, 880.00]; // D5 and A5 harmonious interval
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.25 + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + idx * 0.25);
    osc.stop(ctx.currentTime + idx * 0.25 + 1.2);
  });
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}
```

---

<div style="page-break-after: always;"></div>

# 7. SYSTEM TESTING

## 7.1 Testing Strategy
The system underwent rigorous testing across four tiers:
1. **Automated Unit Testing**: Executed via `pytest`, verifying internal models, haversine algorithms, name sanitization, and fallback rankings.
2. **Safety Rule Verification**: Validating that weather block rules properly halt recommendations during extreme meteorological conditions.
3. **API Performance Benchmarking**: Stress-testing query endpoints to measure response latency under various geographic regions.
4. **Client Usability & Cross-Browser Verification**: Validated across Chrome, Safari iOS, Mozilla Firefox, and Edge.

## 7.2 Safety Constraint Verification Results
| Test Scenario | Input Conditions | Expected Behavior | Test Result |
| :--- | :--- | :--- | :--- |
| **High Rain Likelihood** | Rain Probability = 100%, Precipitation = 0.18mm | Suggestions paused; safety explanation returned | **PASSED** |
| **Severe Cold Front** | Feels-like temperature = -12°C | Outdoor activity halted due to hypothermia risk | **PASSED** |
| **High Wind Storm** | Wind speed = 55 km/h | Activity paused due to falling branch hazard | **PASSED** |
| **Thunderstorm Detected** | WMO Weather Code 95 (Thunderstorm) | All outdoor breaks halted immediately | **PASSED** |
| **Night Walk Request** | `is_day = False`, `allow_after_dark = True` | Outings allowed with evening safety guidelines | **PASSED** |

## 7.3 Performance Benchmark & Latency Profiling
Testing was performed by querying coordinates for various metropolitan centers:

| Geographic Location | Previous Latency (Overpass Only) | New Latency (Concurrent Race) | Improvement |
| :--- | :--- | :--- | :--- |
| **Oxford, UK** | 78.4 seconds (Timeout / Retry) | **2.19 seconds** | **97.2% faster** |
| **Athens, Greece** | 42.1 seconds | **2.89 seconds** | **93.1% faster** |
| **Indore, India** | 38.6 seconds | **2.35 seconds** | **93.9% faster** |
| **San Francisco, USA** | 64.2 seconds | **2.41 seconds** | **96.2% faster** |

All 17 automated test suites completed in **0.09 seconds**, achieving 100% test pass rates without external network dependency.

---

<div style="page-break-after: always;"></div>

# 8. OUTPUT FORMS & USER INTERFACE SCREENS

The user interface is structured into four primary views accessible via a persistent bottom navigation bar:

### 8.1 Plan View (Outing Filter & Preferences)
- **Time Free Selector**: Interactive range slider with 1-tap presets (15m, 30m, 45m, 60m, 90m, 2h).
- **Physical Energy Selector**: Segmented toggles (*Low*, *Medium*, *High*) adjusting travel radius.
- **Location Selector**: 1-tap "Use my location" GPS button or custom city text field.
- **Atmospheric Summary**: Real-time temperature, precipitation probability, UV index, and golden hour indicators.
- **Candidate Suggestion Cards**: Clean cards detailing walking minutes, dwell minutes, effort rating, and specific mindful activities.

### 8.2 Outing View (Navigation & Companion Hub)
- **Interactive Mini-Map**: Dynamic Leaflet map displaying user origin, destination marker, and estimated walking route.
- **1-Tap Directions**: Direct integration links for Google Maps (`travelmode=walking`), Apple Maps, and OpenStreetMap.
- **Calendar & Share Actions**: 1-click Google Calendar / `.ics` file generation and native "Walk With Me" share invite.

### 8.3 Outing Companion Mode (Distraction-Free Screen)
- **Dual Display Timers**: Live countdown showing time remaining at the destination vs. total trip return deadline.
- **Ambient Alert System**: Plays an audible two-tone chime and triggers device vibration when dwell time ends.

### 8.4 Journal View (Habit Streaks & Reflections)
- **Habit Bar**: Tracks consecutive daily streaks, total cumulative mindful minutes, and unlocked achievement badges.
- **Field Notes**: Chronological feed of past outings, complete with mood tags (🌿 *Refreshing*, ☀️ *Sunny*, 🏃 *Active*, 🤫 *Quiet*), text reflections, and captured photos.

### 8.5 Settings View (Engine Telemetry & Privacy)
- **AI Engine Status**: Displays active reasoning engine status (Fast Smart Engine, Gemini Flash, Groq, or Ollama).
- **Evening Safety Preferences**: Toggle to permit night outings with automated safety notices.
- **PWA Controls**: Direct install trigger and offline cache status.

---

<div style="page-break-after: always;"></div>

# 9. LIMITATIONS

1. **Walking Path Geometries**: Walking durations are calculated using straight-line haversine distance multiplied by an urban pedestrian detour coefficient ($1.3\times$). While highly reliable for short urban distances, it does not account for complex physical barriers (rivers without footbridges, restricted highways).
2. **OpenStreetMap Data Density**: Coverage quality depends on OpenStreetMap volunteer mapping density. Rural regions may exhibit fewer categorized green spaces compared to densely mapped metropolitan areas.
3. **Sound Playback Restrictions in Mobile Browsers**: Mobile operating systems (iOS Safari, Android Chrome) enforce strict user-gesture policies requiring initial touch interaction before playing Web Audio chimes.
4. **Non-Commercial Scope**: The system deliberately excludes commercial venues (indoor malls, coffee shops, amusement centers) to focus strictly on nature-based restoration.

---

<div style="page-break-after: always;"></div>

# 10. CONCLUSION & FUTURE ENHANCEMENTS

## 10.1 Conclusion
The **Touch Grass Planner** successfully demonstrates how modern web engineering, geospatial computing, and environmental heuristics can be harmonized to promote digital wellness and cognitive recovery. By addressing the critical bottleneck of third-party spatial query latency through concurrent racing, the application achieves instantaneous response times without costly proprietary mapping APIs.

Furthermore, its privacy-preserving architecture, local-first journal storage, and "Put Phone Away" audio companion mode offer an effective technological antidote to digital burnout. The project proves that software can be designed not to monopolize human attention, but to empower users to disconnect, step outside, and recharge.

## 10.2 Future Enhancements
- **Multi-Modal Transit Integration**: Incorporating short bicycle or public transit options for larger time budgets (>120 minutes).
- **Offline Vector Map Tile Packs**: Bundling local vector map tiles directly within the PWA cache for complete disconnected operation in remote wilderness areas.
- **Contextual Air Quality Indices (AQI)**: Integrating real-time particulate matter ($PM_{2.5}$, $PM_{10}$) telemetry from Open-Meteo Air Quality APIs.
- **Multi-Lingual Localization**: Supporting regional languages across India and international locales.

---

<div style="page-break-after: always;"></div>

# 11. BIBLIOGRAPHY & REFERENCES

1. Kaplan, R., & Kaplan, S. (1989). *The Experience of Nature: A Psychological Perspective*. Cambridge University Press.
2. Bratman, G. N., et al. (2019). "Nature and mental health: An ecosystem service perspective." *Science Advances*, 5(7), eaax0903.
3. Fielding, R. T. (2000). *Architectural Styles and the Design of Network-based Software Architectures*. Doctoral Dissertation, University of California, Irvine.
4. OpenStreetMap Contributors. (2026). *OpenStreetMap Database and Overpass API Documentation*. Retrieved from https://www.openstreetmap.org.
5. Zippenfenig, P. (2026). *Open-Meteo: Free Weather Forecast APIs*. Retrieved from https://open-meteo.com.
6. Mozilla Developer Network (MDN). (2026). *Progressive Web Apps (PWAs) & Service Worker API Documentation*. MDN Web Docs.
7. Tiangolo, S. (2026). *FastAPI Documentation: High performance, easy to learn, fast to code, ready for production*. Retrieved from https://fastapi.tiangolo.com.
8. Leaflet Developers. (2026). *Leaflet: An open-source JavaScript library for mobile-friendly interactive maps*. Retrieved from https://leafletjs.com.

---

<div style="page-break-after: always;"></div>

# 12. APPENDICES

## Appendix A: Key API Schemas & Data Models

### Request Schema (`SuggestRequest`):
```json
{
  "place": "Indore",
  "lat": 22.7196,
  "lon": 75.8577,
  "minutes": 45,
  "energy": "medium",
  "interests": ["quiet", "greenery"],
  "allow_after_dark": true
}
```

### Response Schema (`SuggestResponse`):
```json
{
  "suggestions": [
    {
      "place_id": "way/10928374",
      "place_name": "Pipliyapala Regional Park",
      "category": "park",
      "lat": 22.6845,
      "lon": 75.8561,
      "walk_minutes": 12,
      "distance_m": 950,
      "activity": "Take an unhurried stroll along the lakeside trail",
      "reason": "Offers peaceful open vistas and lush tree canopy",
      "duration_minutes": 21,
      "effort": "moderate",
      "osm_url": "https://www.openstreetmap.org/way/10928374",
      "google_maps_url": "https://www.google.com/maps/dir/?api=1&destination=22.6845,75.8561&travelmode=walking",
      "apple_maps_url": "https://maps.apple.com/?daddr=22.6845,75.8561&dirflg=w"
    }
  ],
  "weather": {
    "temperature_c": 24.2,
    "feels_like_c": 23.8,
    "precipitation_mm": 0.0,
    "rain_chance_pct": 5,
    "wind_kmh": 12.4,
    "is_day": true,
    "thunderstorm": false,
    "summary": "clear sky",
    "sunset": "17:48",
    "sunrise": "06:45",
    "uv_index": 5.2,
    "golden_hour": false
  },
  "location_label": "Indore, Madhya Pradesh, India",
  "engine": "fast_heuristic",
  "notes": []
}
```

## Appendix B: Sample Configuration & Environment Settings
```env
# Touch Grass Planner - Environment Configuration (.env)
TG_SEARCH_RADIUS_M=5000
TG_COORD_DECIMALS=3
TG_ALLOW_AFTER_DARK=true
TG_DB_PATH=data/touchgrass.db

# Optional Cloud Acceleration (if enabled)
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
GROQ_API_KEY=
GROQ_MODEL=llama-3.3-70b-versatile
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=gemma4
```
