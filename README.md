# LegacyLens

## Legacy Code Modernization Visualizer

LegacyLens is a frontend-only interactive dashboard that demonstrates how a legacy monolithic application could be analyzed and visually transformed into modular services.

The included demonstration uses **Atlas ERP Legacy**, a simulated Java 8 monolith with realistic mock architecture and code-health data. No backend, database, authentication server, API key, or real AI service is required.

## Main Features

- Legacy modernization overview and KPI dashboard
- Interactive architecture visualization with Cytoscape.js
- Node inspection, connected-node highlighting, zoom, pan and drag
- Dependency mapping with working All/Critical/Circular/Shared filters and circular dependency analysis
- Simulated before/after dependency refactor preview
- Code health metrics and hotspot filtering/sorting
- Chart.js radar and technical-debt doughnut charts
- Eight suggested microservice boundaries
- Proposed microservices architecture graph
- Before vs after architecture comparison
- Expandable migration roadmap
- Migration checklist stored in localStorage
- Simulated AI modernization copilot using local keyword matching
- Global module/service search
- Notification dropdown and toast system
- Local file-selection demo using the browser File API only
- Responsive desktop/tablet/mobile layout
- GitHub Pages compatible relative paths

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Chart.js via CDN
- Cytoscape.js via CDN
- Font Awesome via CDN
- Google Fonts via CDN

## Backend

No backend is used. The application stores its demonstration data in `js/data.js` and migration checklist state in browser `localStorage`.

The local project analyzer only reads selected **file names** in the browser. It does not upload source code anywhere.

## Project Structure

```text
legacy-code-modernization/
├── index.html
├── .nojekyll
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── app.js
│   ├── navigation.js
│   ├── dashboard.js
│   ├── charts.js
│   ├── architecture.js
│   ├── dependencies.js
│   ├── modernization.js
│   ├── migration.js
│   ├── search.js
│   └── copilot.js
├── assets/
│   └── images/
└── README.md
```

## GitHub-Ready Package

This package is already organized for GitHub Pages. Keep `index.html`, `README.md`, `.nojekyll`, `css/`, `js/`, and `assets/` at the repository root. Do not move the CSS or JavaScript files out of their folders because `index.html` uses those relative paths.

## Run Locally

### Option 1 — Open directly

Open `index.html` in a modern browser.

### Option 2 — VS Code Live Server

Open the folder in VS Code and launch `index.html` using the Live Server extension.

> Internet access is needed for the CDN-hosted Chart.js, Cytoscape.js, icons, and fonts.

## Deploy with GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of `legacy-code-modernization` to the repository root.
3. Commit and push the files to the `main` branch.
4. Open the repository **Settings**.
5. Open **Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/ (root)**.
8. Click **Save**.
9. After GitHub publishes the site, open the GitHub Pages URL shown in the Pages settings.

No build command, Node.js, npm, environment variable, server, or database is needed.

## Presentation Flow

For an academic demonstration, a strong walkthrough is:

1. Overview
2. Architecture Map
3. Code Health
4. Dependencies
5. Circular Dependency Refactor
6. Modernization Strategy
7. Proposed Architecture
8. Before vs After
9. Migration Plan
10. Modernization Copilot

## Demo Disclaimer

LegacyLens is a university/project demonstration. Architecture metrics, modernization scores, technical-debt estimates, AI recommendations, and projected improvements are simulated and do not represent analysis of real source code.
