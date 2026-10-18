# Adhunik Bharat Party — Civic Engagement & Policy Analytics Platform

A responsive website and civic opinion platform for आधुनिक भारत पार्टी.

**Rooted in Heritage. Equal in Rights. Driven by Quality.**

## Run locally

Requires Node.js (v18+); zero external npm packages required (uses native Node.js APIs).

```sh
npm start
# or: node server.js
```

- **Main Website:** [http://localhost:8000](http://localhost:8000)
- **Civic Analytics Suite:** [http://localhost:8000/admin](http://localhost:8000/admin)
- **API Endpoints:** [http://localhost:8000/api/stats](http://localhost:8000/api/stats)

## Key Features

1. **Gradual Day-by-Day Visitor Counter:**
   - Prominently featured in the Hero section (`25,000+ citizens engaged`).
   - Models realistic daily organic civic reach growing day by day + increments with real live user visits.
   - Live badge shows today's visitor progress and pan-India representation.

2. **Structured Civic Opinion Submission:**
   - Categorized input: *Policy Idea*, *Constructive Suggestion*, *Concern / Critique*, *Appreciation*.
   - 9 Pillars selector with priority levels (Urgent, High, Medium).
   - Geographic & demographic tracking: 28 States & 8 UTs, City/District, and Citizen Background (Student, Farmer, Professional, MSME, Educator, etc.).
   - Digital Personal Data Protection (DPDP) Act compliant consent.

3. **Micro-Poll Reactions on Pillars:**
   - 1-click support reaction on each pillar with real-time percentage indicators.
   - Quick "Propose idea" action that preselects the pillar in the feedback form.

4. **Community Voices Showcase:**
   - Real-time display of recent citizen submissions from across India.
   - Filterable perspectives showing citizen roles and locations.

5. **Civic Opinion & Policy Analytics Suite (`/admin`):**
   - **KPI Metrics:** Total Engaged Citizens, Opinions Submitted, Net Constructive Sentiment %, Top Pillar, Represented States.
   - **Trajectory Graph:** 14-day daily visitor growth and daily submission volume.
   - **Breakdown Visualizations:** Engagement by Pillar, Regional Distribution (Top States), Input Category Split, Demographic Split.
   - **Opinion Explorer:** Real-time search, filters (Pillar, Category, State, Status), and status actions (Star for Manifesto, Move to Policy Pipeline, Mark Reviewed).
   - **Data Exports:** One-click CSV and JSON exports for party leadership and manifesto committees.

## Project Structure

- `server.js` — lightweight REST API & static server with analytics, seed data, and persistence
- `dist/index.html` — public website structure with counter, community showcase, and submission form
- `dist/style.css` — responsive styling, micro-animations, and design system
- `dist/app.js` — client logic for visitor tracking, pillar polls, community voices, and submissions
- `dist/admin.html` — policy & sentiment intelligence dashboard
- `dist/admin.css` — dashboard layout and data visualization styles
- `dist/admin.js` — interactive charts, filters, and status management
- `data/` — persistent storage for opinions, visits, and pillar polls
