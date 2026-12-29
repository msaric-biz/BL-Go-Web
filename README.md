# BL Go Web v15

Existing BL Go Web v11 upgraded in place. Source is static HTML, CSS and JS; Leaflet, Lucide, Manrope, existing route and schedule snapshots. No install required for running or deploying.

## Run locally
First restore the original QR images and timetable-source snapshots from the bundled archives:

`python scripts/restore-assets.py`

`python -m http.server 8080 --directory dist` and open http://localhost:8080. Location requires localhost or HTTPS and permission. Map tiles use OpenStreetMap with local map image fallback. Run all checks from the repository root:
```
node tests/routing.test.cjs
node tests/simulation.test.cjs
node tests/app-smoke.cjs
node tests/mobility.test.cjs
```

## Versions 12–13
- Compact hero, unchanged BL Go logo/colors/white Zmijanje embroidery, journey planner before stops/timetables, isolated Demo section.
- Existing routing algorithm, line timetable, selected departure details, language control and simulation retained; tram is no longer presented as an active planner option.
- Stops: searchable 405 catalogue points/aliases (not 405 surveyed physical stops), nearby with consent, local favorites, accessible detail, day/holiday/reduced service, upcoming/first/last/all timetable estimates, line filter and clickable departure.
- Full network filters, single route selection, optional stop markers, switching planning/exploration mode.
- Per-stop stable link/QR and line link sharing; CSV exports retained internally for integration, but removed from the website UI in v13. No automatic offline navigation or offline map tile storage.
- Mobile app preview uses existing web functions, not a screenshot of v14. App install links will be added when published.
- Verified notice reader: disconnected initial feed, favorites-only filter, strict freshness/validity checks; no push notification service. GPS integration remains disconnected and no live arrival ETA, payment/ticket validation, client accounts or analytics service are claimed.
- Source snapshot date 2026-12-24 is not a revalidation of timetable validity.

## Mobile integration with Relja
See INTEGRATION.md. Static read-only JSON derived from the existing sources, not a connected backend. Current v14 code has not been reviewed.

Version 13 (26.12.2026): removed header clock, CSV controls and timetable source/date block; map attribution and in-context estimate notices retained. Monochrome bus/tram selection and map vehicle icons use the BL Go navy/mint palette.

Version 14 (29.12.2026): removed the optional Leaflet prefix/flag on all maps; retained linked OpenStreetMap attribution and moved GeoNames/OSRM credits to the site footer. No route, schedule or feature changes.

Version 15 (29.12.2026): moved the mandatory OpenStreetMap credit to the lower-left corner on all maps, kept the Leaflet prefix disabled, and added versioned CSS/JS URLs to avoid stale assets.

## GitHub mirror
Public source mirror of the deployed BL Go Web v15 (29.12.2026). Live site: https://bl-go-banjaluka.poisedgiant32.chatgpt.site/ . The `asset-archives/` ZIPs preserve each original binary asset byte for byte; restore them before running locally. The original hosting-specific project identifier is excluded. GitHub Pages publishes the complete website from `dist/` using `.github/workflows/pages.yml` (restore original assets, validate, upload and deploy). Public URL: https://msaric-biz.github.io/BL-Go-Web/ . The original BL Go site remains available; existing QR and share links keep their original canonical URL.
