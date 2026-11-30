# Touch Grass Planner (blaze-and-back)

A mobile-first **Progressive Web App (PWA)** that helps you step away from screens and recharge outdoors.

Tell it how long you have and how much energy you have. It evaluates current weather conditions, UV index, and nearby green spaces, viewpoint spots, parks, and trails, quickly selects the best fits, and generates a rich **outing card**. You can preview the route on an interactive mini-map, launch walking navigation, schedule it on your calendar, or activate **"Put Phone Away" Outing Companion Mode** with automated audio chimes.

The repository is named **`blaze-and-back`** after the trail blaze markers painted on trees and stones, and the idea of a round-trip outing bounded by a time budget.

---

## ✨ Features & Highlights

- 📱 **Mobile-First Progressive Web App (PWA)**: Installable on iOS (Safari Add to Home Screen) and Android/Chrome with offline app shell caching and standalone UI.
- ⚡ **Ultra-Fast Engine (<2s response)**: Races Overpass API and parallel Nominatim categories with an instant heuristic ranking engine. No local Ollama setup required!
- 🤖 **Flexible AI Choice**: Zero setup required out of the box, with optional native support for **Google Gemini Flash**, **Groq**, **OpenAI**, or local **Ollama** (`gemma`, `llama3`, etc.).
- 🗺️ **Interactive Mini-Map & 1-Tap Navigation**: In-app Leaflet map with direct turn-by-turn links to **Google Maps** (walking mode), **Apple Maps**, and **OpenStreetMap**.
- 📴 **"Put Phone Away" Outing Companion Mode**: Distraction-free live countdown displaying walking time vs. stay time. Plays an ambient audio chime and vibrates your device when it's time to head back.
- 🌅 **Environmental & Solar Insights**: Real-time **Golden Hour** indicators, exact **Sunset & Sunrise** times, and **UV Index** warnings via [Open-Meteo](https://open-meteo.com).
- 📓 **Field Journal, Streaks & Badges**: Local-first streak tracking, mindful minutes counter, mood logging (😊 😌 😐 😔), and milestone badges (*Sprout*, *Trailblazer*, *Sunset Seeker*, *Century Club*).
- 📅 **Calendar & Social**: 1-click **Google Calendar** & standard `.ics` export, plus a **"Walk With Me"** invitation share sheet.
- 🌙 **24/7 Outings & After-Dark Safety**: Full support for evening/night walks with automated safety guidance.
- 🔒 **Zero Tracking & Privacy First**: Locations are coarsened; journal entries and feedback stay entirely on your device.

---

## How it works

```mermaid
flowchart TD
    A["Browser: minutes, energy, location, interests"] --> B["FastAPI Backend / Vercel Serverless"]
    B --> C["Open-Meteo: weather, UV, sunset & golden hour"]
    B --> D["OpenStreetMap: Overpass + parallel Nominatim race"]
    C --> E["Rule filters: weather, daylight, time, energy"]
    D --> E
    E -->|nothing fits| F["Explain why & suggest when to step out"]
    E -->|candidates| G{"AI / Engine Selection"}
    G -->|Fast Engine| H["Deterministic ranking & tailored activities"]
    G -->|Gemini / Groq / OpenAI| I["Cloud LLM rank & context explanation"]
    G -->|Local Ollama| J["Local model rank & explanation"]
    H --> K["Diverse Outing Suggestions"]
    I --> K
    J --> K
    K --> L["Interactive Mini-Map & 1-Tap Directions"]
    K --> M["Outing Companion Mode: live timer & chime"]
    K --> N["Field Journal: log mood, streak & badges"]
```

---

## Quick start

You need Python 3.11 or newer.

```bash
# 1. Clone & enter repository
git clone https://github.com/Swasti2004/blaze-and-back.git
cd blaze-and-back

# 2. Set up virtual environment
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# 3. Run the development server
uvicorn app.main:app --host 0.0.0.0 --port 8000

# 4. Open http://localhost:8000 in your browser
```

The app works instantly with zero API keys or local AI setup using the built-in **Fast Smart Engine**.

### Optional: Cloud AI Acceleration

If you prefer an LLM to generate narrative recommendations, set any of the following environment variables:

```bash
# Google Gemini (Free & fast)
export GEMINI_API_KEY="your-gemini-api-key"
export GEMINI_MODEL="gemini-2.5-flash"

# Or Groq (Ultra-fast Llama)
export GROQ_API_KEY="your-groq-api-key"
export GROQ_MODEL="llama-3.3-70b-versatile"

# Or OpenAI
export OPENAI_API_KEY="your-openai-api-key"
```

### Optional: Local Ollama Model

If you prefer to run entirely offline with Ollama:
```bash
ollama run gemma2:9b
export OLLAMA_MODEL="gemma2:9b"
```

---

## Deploying to Vercel

This repository is ready to deploy on **Vercel** with zero extra configuration:

1. Import the repository in [Vercel](https://vercel.com/new).
2. Framework Preset: **Other**.
3. (Optional) Set `GEMINI_API_KEY` or `GROQ_API_KEY` in Environment Variables.
4. Click **Deploy**. Vercel will build the Python serverless function and host static assets via Edge CDN.

---

## Configuration

All settings are environment variables and all are optional.

| Variable | Default | What it does |
|---|---|---|
| `GEMINI_API_KEY` | `None` | Google Gemini API key for cloud LLM reasoning |
| `GROQ_API_KEY` | `None` | Groq API key for high-speed cloud reasoning |
| `OPENAI_API_KEY` | `None` | OpenAI API key |
| `OLLAMA_MODEL` | `gemma4` | Local model tag if Ollama is running |
| `OLLAMA_URL` | `http://localhost:11434` | Where Ollama is listening |
| `TG_SEARCH_RADIUS_M` | `5000` | Search radius in meters (default 5 km) |
| `TG_COORD_DECIMALS` | `3` | Coordinate rounding before outside requests (~110 m privacy radius) |
| `TG_ALLOW_AFTER_DARK` | `true` | Allow suggestions after dark with safety notes |
| `TG_DB_PATH` | `data/touchgrass.db` | Where local feedback is stored |

---

## Tests

```bash
python -m pytest -v
```

All 17 unit tests run in less than 0.2 seconds with 100% mocked external dependencies.

---

## License

MIT. See `LICENSE`. Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Weather data by [Open-Meteo](https://open-meteo.com).
