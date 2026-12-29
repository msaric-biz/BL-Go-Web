# BL Go Web v15 — integration contract and next steps
Date: 2026-12-24. Preserve the site identity and original v11 commit 00dac8d610df564afbd9ff720acc86e89bcb336b in Git history.

## Data endpoints (same origin, current private audience)
- `/api/v1/network.json`: versioned snapshot generated from existing JS data by `node scripts/export-network.cjs`. Includes 56 lines (24 urban, 32 suburban), 112 direction entries, 405 searchable points, aliases, stop IDs, partial/confirmed flags, route paths, six terminal timetable regimes, flags and sources. Coordinates are **[latitude, longitude]**. Schedule minutes since midnight; flagged records must not be silently guessed or used by automatic planner. Offset minutes are model estimates, not measured arrivals.
- `/api/v1/status.json`: snapshot connection states. Read-only static metadata, not service health monitor.
- `/api/v1/alerts.json`: deliberately disconnected. When authorized provider data is available, same-origin server should publish `{connected:true, source, generatedAt, alerts:[{title,message,confirmed:true,validFrom,validUntil,lineIds:[],stopIds:[]}]}`. All timestamps ISO 8601; stale feed older than 1h or future timestamps >30s are rejected; only currently valid, confirmed notices shown. Empty lineIds and stopIds are network-wide. Favorites stored in local browser, no signed account and no background push.
- `/vehicle-positions.json`: preserved existing own-origin GPS adapter; no real vehicles yet. Existing v11 freshness rules. Do not interpret the simulation as live.
- Link scheme `/#stajaliste=s-xxxxxxxx`, `/#linija=9` (internal ID, not printed bus number). Stop IDs are deterministic FNV-1a hash of normalized name and 5-decimal lat/lng; stable for this snapshot, changes to name or coordinate require explicit ID migration/alias mapping. QR files under `dist/qr/` target the existing hosted URL. Regenerate with `python scripts/generate-stop-qr.py` (ReportLab and Pillow required only for regeneration). Existing site access restrictions are retained; links/QR do not grant permission.
- App and web should agree on a stable route/stop ID registry and versioned data before adopting a shared backend. Choose native app links/universal links when app identifiers and custom domain are confirmed. No actual app integration yet.

## Implementation and limitations
New UI files mobility.css, mobility.js; pure shared model mobility-core.js. Existing routing.js and data unchanged; existing app.js changed only to add line share control. Simulated GPS remains separate. Location permission is requested only on user action; coordinates stay in the client state, distances are straight-line. Only matched confirmed direction and unflagged departure records receive estimated time. The stop catalogue includes aliases and approximations. See v11 handover for sources and known data issues; verify with operators before deployment to a public production audience. Intermediate estimated times not suitable for service guarantees. Day type and holiday/reduced regimes require user choice. Existing planner supports up to one transfer. No real ticketing, fare calculation, transit accessibility survey, multi-modal/tram routes, push notification infrastructure, automated ingestion, backend admin panel, usage analytics or contact channel. Do not enable a fictitious service.

## Next
1. Compare v14 identifiers, schema and real screenshots with web; map IDs without changing existing dataset ordering.
2. Agree shared operator feeds, security, freshness, licensing and access. Replace static snapshot export with authorized versioned API; do not expose credentials.
3. Implement verified real-time GPS + ETA, service alerts with push subscriptions, and ticket issuer integration only after provider agreements.
4. Test actual Android/iOS devices, accessibility, all six timetable regimes, holidays, full network, GPS and delay data in field. Keep demo mode distinctly marked.

V13 UI update: header clock and CSV download controls removed; source provenance and internal export helpers preserved. The timetable data snapshot is unchanged.
