# Future BL Go-owned GPS feed
This version includes a disconnected read-only own-origin display adapter. It does not track any bus until BL Go hardware/telematics, operator authorization and a secure ingestion backend are provisioned. The static website has no write API. No third-party competitor GPS endpoint is called.

Display contract (same-origin endpoint vehicle-positions.json):
- source: "BL Go GPS"
- connected: true only once the feed is wired and available
- generatedAt: ISO 8601 timestamp of the snapshot
- vehicles: an array of records, each with lineId (integer matching the route array index), lat, lng, timestamp (ISO 8601)
- timestamps older than 120 seconds or inconsistent coordinates are not shown.

For a real integration, run a separate server with authenticated device ingestion (per-device keys and TLS), a fleet-to-line/direction assignment, validation of position/staleness, and read-only public snapshot/ETA service. Do not expose device credentials on the website. Validate actual stop-level ETAs and both-direction street geometries before claiming live arrivals. Initial payload is intentionally empty.
