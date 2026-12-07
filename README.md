# College-Town Housing Market Analysis

An interactive analysis of completed home sales around 11 university campuses, covering 35,442 records in 18 cities and towns across 11 states. The site calculates its results from the included CSV dataset in the browser.

## Live site

https://ianthew.github.io/campustown-home-sales-site/

## What the site covers

The analysis answers ten questions: which city has the highest median sale price; where mean prices diverge most from medians; how price rules change city rankings; how campus-area medians changed from 2024 to 2025; campus-area days on market and property-tax burden; city prices by bedroom count; days on market across a selected budget; monthly sales by city and year; and sale counts and campus distance for a selected campus, budget, and bedroom minimum.

The Market Explorer adds a U.S. city map, combined filters, four summary metrics, city-to-city comparisons, a sortable city summary, and shareable filter URLs. Questions include charts, tables, and responsive controls. Light and dark themes, question navigation, and chart tooltips are included. An Insights section compares price distributions before and after the common price rule and reflects on coding-agent use.

## Data and methods

The dataset is version 1.0, collected in March 2026. Values are reported by the collection source and are not independently verified against county records. Price-based questions and the dashboard use the inclusive $10,000–$5,000,000 range (35,371 sales); Q2 uses every row to show the effect of outliers, Q3 compares all rows with the valid-price range, and Insights compares both populations. Q9 counts dated sales without a price rule. Q10 applies its selected budget and bedroom minimum within the common price range.

Other question-specific rules: Q4 groups by campus and closing year (2024/2025); Q5 calculates days on market as contract date minus list date and requires both dates; Q6 includes valid-price sales only when annual property tax is greater than $0 and strictly less than 10% of sale price, using the same qualifying sales in numerator and denominator; Q8 applies its selected price range within the common range and also requires both listing and contract dates. Missing values are not treated as zero. Repeated addresses remain separate sales; `listing_id` identifies records. Recorded campus distances are straight-line distances, and missing feature values are treated as Unknown in the dashboard. See [the data description sheet](docs/data_description_sheet.md) and the site's Data and Methods section for details.

## Tools

GitHub Copilot and OpenAI Codex assisted development. The site uses HTML, CSS, and vanilla JavaScript, with local Leaflet assets for the map and Manrope/Inter fonts. GitHub Pages publishes the repository files directly through GitHub Actions. Validation recorded in [AGENT_LOG.md](AGENT_LOG.md) includes independent CSV and SQLite calculations, Python checks, Chromium/Playwright responsive and interaction checks, JavaScript syntax checks with Node.js, and `git diff --check`.

## Design rounds

Four design rounds used human feedback to refine the finished site: Round 1 established page layout and navigation; Round 2 added the K1 visual identity, typography, and licensed local fonts; Round 3 improved chart clarity, layout balance, map behavior, and mobile use; Round 4 strengthened visual hierarchy, shortened explanatory text, and unified chart highlights across light and dark themes. Later follow-ups refined the Market Explorer layout, charts, mobile map, and question navigation.

## Repository structure and local setup

- `index.html`, `design-system.css` — site markup, calculations, interactions, and styling
- `data/` — source data in CSV, Excel, SQLite, DuckDB, and Parquet formats; the site reads the CSV
- `docs/data_description_sheet.md` — dataset fields, limitations, and guidance
- `vendor/` — local Leaflet, map boundaries, fonts, and their license files
- `AGENTS.md`, `AGENT_LOG.md` — project instructions and development/validation history
- `.github/workflows/pages.yml` — static GitHub Pages deployment

To run locally, clone the repository and serve its root with any static HTTP server, then open its local URL. For example, with Python installed, run `python -m http.server 8000` from the repository root and visit `http://localhost:8000`. The CSV is loaded using a relative URL, so opening `index.html` directly as a file is not supported. No dependency install or build step is required.

## Citation

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.
