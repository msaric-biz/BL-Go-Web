"""Restore the exact original QR PNGs and timetable snapshots from the repository archives."""
from pathlib import Path
from zipfile import ZipFile
ROOT = Path(__file__).resolve().parents[1]
count = 0
for archive in sorted((ROOT / "asset-archives").glob("*.zip")):
    with ZipFile(archive) as bundle:
        for info in bundle.infolist():
            path = (ROOT / info.filename).resolve()
            if ROOT not in path.parents:
                raise ValueError(f"Unsafe archive path: {info.filename}")
            if not (info.filename.startswith("dist/qr/") or info.filename.startswith("source-data/times/")):
                raise ValueError(f"Unexpected asset path: {info.filename}")
            if not info.is_dir():
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(bundle.read(info))
                count += 1
print(f"Restored {count} original assets.")
