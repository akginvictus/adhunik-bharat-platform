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
- **JanVaani Super-App (मंच, संवाद, सेवा, पहचान):** [http://localhost:8000/feed](http://localhost:8000/feed)
- **Civic Analytics Suite:** [http://localhost:8000/admin](http://localhost:8000/admin)
- **API Endpoints:** [http://localhost:8000/api/stats](http://localhost:8000/api/stats), `/api/feed`, `/api/chats`, `/api/miniapps`

## JanVaani (जनवाणी) — The Civic Super-App of Bharat

A distinctive Indian civic super-app built with indigenous motifs, sovereign data privacy, and multi-modal citizen-governance tools:

1. **Townsquare (मंच):**
   - Public policy timeline ("Vaani") with verified representative badges (Gold Tricolor & Blue).
   - Citizen referendum polls with verified elector voting.
   - Trending topics across Bharat (`#HomegrownAI`, `#MSPGuarantee`, `#OlympicMission2036`).
   - "Samarthan" (Support/Likes), "Goonj" (Echo/Reposts), and "Vichar" (Replies).

2. **Samvaad (संवाद — WhatsApp Civic Messenger):**
   - 2-pane citizen messenger connecting voters directly to local MLAs/MPs and constituency circles.
   - Constituency Circles (e.g. Pune South Vidhan Sabha 204), Official Policy Broadcast channels, and 1-on-1 direct citizen reps.
   - Voice note dispatches, encrypted delivery status with double blue ticks (`✓✓`).

3. **Seva (सेवा — WeChat Civic Mini-App Ecosystem):**
   - **Kisan Direct Market (किसान डायरेक्ट):** Direct farm-to-urban table produce from certified FPOs with smart escrow settlement.
   - **Infra SLA Escrow Auditor (सड़क परीक्षक):** Tracks contractor maintenance bonds (20% withheld in public escrow) with 48h live SLA clocks for potholes and civic defects.
   - **MP/MLA Scorecard (जनप्रतिनिधि रिपोर्ट):** Objective parliamentary attendance, questions asked, and MPLAD fund utilization.
   - **9 Pillars Manifesto Tracker:** Real-time progress bars and draft model bill tracking.

4. **Citizen Pass (पहचान):**
   - Cryptographically signed digital civic pass with Ashoka hologram watermark, elector photo, and dynamic QR verification under DPDP Act 2023.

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
