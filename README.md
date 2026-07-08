<div align="center">

# 🎬 Netflix Executive Business Intelligence Dashboard

**An enterprise-grade BI dashboard analyzing 8,807 Netflix titles — built to the standard of a real content-strategy analytics tool, not a tutorial project.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Node](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](#license)

[Live Demo](#) · [Screenshots](#-screenshots) · [Features](#-features) · [Getting Started](#-getting-started)

</div>

---

## 📖 Overview

This project turns the public **Netflix Movies and TV Shows** dataset (Kaggle, 8,807 titles / 122 countries) into a full-stack executive BI tool: a dark, glassmorphic dashboard with 15 interactive charts, a live filter engine, an auto-generated business insights layer, and a board-ready Executive Report with CSV/Excel/PDF export.

It's built the way a real analytics team would build it — a documented data-cleaning pipeline with a logged data-quality report (including a genuine upstream defect that was found and fixed, not just imputed missing values), a repository-pattern backend that runs against real MongoDB aggregation pipelines in production and falls back to an in-memory store for zero-setup local demos, and a frontend where every chart responds live to a shared global filter state.

**Why this project exists:** to demonstrate, in one portfolio piece, the skills a Business Analyst / Data Analyst / BI Analyst / Product Analyst role actually asks for — data cleaning and quality auditing, KPI definition, aggregation-pipeline design, dashboard UX, and translating numbers into a written business narrative.

---

## ✨ Features

### 📊 Executive Dashboard
- 8 top-line KPIs (total titles, movies, TV shows, directors, countries, avg. duration, latest release year, most common rating) with animated counters
- Headline charts: content mix, top genres, growth trend, country footprint

### 📈 Analytics — 15 Interactive Charts
| # | Chart | Type |
|---|---|---|
| 1 | Movies vs TV Shows | Donut |
| 2 | Top 10 Genres | Horizontal Bar |
| 3 | Content by Country | Interactive ranked/proportional view |
| 4 | Year-wise Content Growth | Line |
| 5 | Ratings Distribution | Pie |
| 6 | Duration Analysis | Histogram |
| 7 | Director-wise Analysis | Top 10 Bar |
| 8 | Release Trend (Movies vs TV) | Stacked Line |
| 9 | Country × Genre Heatmap | Custom Grid |
| 10 | Top Producing Countries | Ranked Bar |
| 11 | Average Duration by Genre | Bar |
| 12 | Rating vs Content Type | Grouped Bar |
| 13–14 | Movies / TV Shows Added Per Year | Bar |
| 15 | Monthly Content Addition Trend | Line |

> **Note on the "world map":** a literal choropleth was deliberately skipped in favor of an interactive ranked/proportional country view — with ~70% of the catalog concentrated in 10 countries, most nations would render as unreadable slivers on a map. The ranked view surfaces exact counts and supports click-to-filter, which is more decision-useful for an executive audience. See `CountryDistributionChart.jsx` for the reasoning.

### 🎛️ Global Filter Engine
Country, genre, rating, release year range, duration range, director, content type, and title search — all options populated live from the dataset (not hardcoded), driving every chart and KPI simultaneously.

### 🧠 Business Insights (Auto-Generated)
A rule-based insights engine answers seven standing business questions live against the current filter scope — top markets, genre concentration, movies-vs-TV strategic shift, rating skew, peak growth years, top directors, and a synthesized strategic recommendation.

### 📄 Executive Report
A board-ready summary page — Key Findings, Growth Trends, Market Analysis, Business Opportunities & Recommendations, Future Predictions & Strategic Decisions — generated dynamically from live aggregates, with:
- **Export CSV** — full filtered dataset
- **Download Excel** — dependency-free `.xls` export (the popular `xlsx` npm package has an [unpatched security advisory](https://github.com/advisories/GHSA-4r6h-8v6p-xvw6), so this project generates Excel-compatible output natively instead of shipping a vulnerable dependency)
- **Print / Save PDF** — dedicated print stylesheet for clean report output

### 🔍 Data Quality & Transparency
An **About Dataset** page documenting the full cleaning methodology, including a real structural defect discovered in the source data (three rows had `duration` values shifted into the `rating` column) and how it was detected and repaired — full transparency over what was cleaned and why.

### 🎨 Design
Dark "control-room" theme — near-black glass panels, sparing Netflix-red accents, amber/teal/violet data series, condensed display type for KPI numbers, monospace for data labels. Signature "signal-scan" animation on load. Fully responsive, mobile nav included.

---

## 🛠️ Tech Stack

**Frontend** — React 19 · Vite · Tailwind CSS v4 · Framer Motion · Recharts · React Icons · React Router

**Backend** — Node.js · Express · Mongoose

**Database** — MongoDB (Atlas-ready), with a repository-pattern in-memory fallback for zero-setup local demos

**Data Processing** — Python · Pandas (cleaning pipeline with a logged data-quality report)

**Deployment-ready for** — Vercel (frontend) · Render (backend + MongoDB Atlas)

---

## 🏗️ Architecture

```
netflix-executive-bi/
├── data-processing/            # Python/Pandas cleaning pipeline
│   ├── clean_netflix_data.py   # raw CSV -> cleaned, structured JSON
│   ├── raw/                    # source Kaggle CSV goes here
│   └── processed/              # netflix_processed.json + data_quality_report.json
│
├── backend/
│   ├── src/
│   │   ├── models/              # Mongoose schema (Title)
│   │   ├── repositories/        # MongoRepository + MemoryRepository (shared interface)
│   │   ├── controllers/         # KPI, analytics, titles, insights controllers
│   │   ├── routes/               # REST route definitions
│   │   ├── services/             # insightsService (rule-based business insights)
│   │   ├── middleware/           # centralized error handling
│   │   └── config/               # MongoDB connection
│   ├── scripts/seed.js          # loads processed JSON into MongoDB
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── api/client.js         # Axios client + typed endpoint helpers
    │   ├── context/               # global filter state
    │   ├── components/
    │   │   ├── charts/            # 15 chart components, one per visualization
    │   │   ├── layout/            # Sidebar, MobileNav, AppLayout
    │   │   ├── filters/           # FilterPanel
    │   │   └── ui/                 # GlassCard, KPICard, AnimatedCounter, etc.
    │   ├── pages/                  # Landing, Dashboard, Analytics, Insights, Reports, AboutDataset
    │   └── utils/export.js         # CSV / Excel / Print export utilities
```

**Design decision — repository pattern on the backend:** `MongoRepository` and `MemoryRepository` implement an identical interface (`getKPIs`, `getTopGenres`, `getCountryGenreHeatmap`, etc.). `MongoRepository` runs real MongoDB aggregation pipelines and is the production path; `MemoryRepository` answers the same queries from the pre-cleaned JSON in plain JS, so the whole app runs instantly with zero database setup for demos and interviews, and swapping to MongoDB is a one-line env var change (`DATA_SOURCE=mongo`).

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+ (only needed if re-running the data pipeline)
- A MongoDB connection string (optional — the app runs in in-memory demo mode without one)

### 1. Data Pipeline (optional — a pre-cleaned dataset is already included)
```bash
cd data-processing
pip install pandas
# place netflix_titles.csv (from Kaggle) into raw/
python clean_netflix_data.py
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
npm start
# -> http://localhost:5000  (runs in in-memory demo mode by default)
```

To use real MongoDB: set `MONGODB_URI` and `DATA_SOURCE=mongo` in `.env`, then `npm run seed` before `npm start`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
# -> http://localhost:5173
```

Open `http://localhost:5173` — the Vite dev server proxies `/api` to the backend automatically.

---

## 📸 Screenshots

> _Add screenshots here after your first local run:_
> `docs/screenshots/landing.png` · `docs/screenshots/dashboard.png` · `docs/screenshots/analytics.png` · `docs/screenshots/insights.png` · `docs/screenshots/reports.png`

| Landing | Dashboard |
|---|---|
| _screenshot_ | _screenshot_ |

| Analytics | Executive Report |
|---|---|
| _screenshot_ | _screenshot_ |

---

## 🗺️ Future Enhancements

- [ ] Dark/Light mode toggle
- [ ] Bookmarks & favorite reports (persisted per user)
- [ ] AI-powered narrative layer (Claude API) for executive summary generation, on top of the existing rule-based insights engine
- [ ] True geographic choropleth as an alternate view alongside the ranked country list
- [ ] Server-side caching (Redis) for aggregation-heavy endpoints at larger scale
- [ ] Auth + per-user saved filter presets
- [ ] Automated data refresh pipeline (scheduled re-ingestion from an updated source)

---

## ⚠️ Data Limitations

This dashboard analyzes a **2021 snapshot** of the Netflix catalog — it does not reflect the live, current catalog. Country reflects production/listing metadata, not licensing-territory availability. No viewership, rating-score, or revenue data is included; all insights are catalog-composition insights, not performance insights. Full methodology and data-quality findings are documented in-app on the **About Dataset** page.

---

## 📄 License

MIT — free to use, modify, and build on for your own portfolio.

---

<div align="center">
Built as a portfolio project demonstrating end-to-end BI development — from raw data to executive decision support.
</div>

