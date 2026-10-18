# Adhunik Bharat Party

A responsive website preview for आधुनिक भारत पार्टी.

**Rooted in Heritage. Equal in Rights. Driven by Quality.**

## Run locally

Requires Python 3; no package installation or build is required.

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000.

## Project files

- `dist/index.html` — website structure and content
- `dist/style.css` — responsive styling and reduced-motion support
- `dist/app.js` — nine pillars, saved priorities, emblem explorer, local idea drafts, download and privacy controls
- `dist/emblem.png` — generated party emblem concept
- `dist/favicon.svg` — browser icon
- `dist/vision.txt` — downloadable founding vision
- `.openai/hosting.json` — existing ChatGPT Sites project identity and static hosting configuration

## Hosting

Serve `dist/` as the website root using any static host. No environment variables or API keys are required. The existing Sites configuration belongs to the original hosted project; do not reuse its project ID when creating a separate Sites project.

## Data and preview scope

The website has no backend, membership registration, email delivery, donation handling or public voting. Priorities and idea drafts are stored only in the visitor's browser local storage. Downloading a draft does not submit it. Visitors can clear this data through the privacy dialog.

Public sign-ups require a real submission destination, a contact address and appropriate privacy arrangements before activation.

The initiative is in development. Name availability and formal party registration remain pending. The emblem is a proposed brand identity, not an allotted election symbol.

## Verification

JavaScript syntax, internal anchors, linked assets and the presence of all nine pillars were checked. Browser-based visual and interaction QA remains outstanding.

## Editing

Update pillar content in `dist/app.js` and keep `dist/vision.txt` aligned. Other copy is in `dist/index.html`. Styling is in `dist/style.css`.
