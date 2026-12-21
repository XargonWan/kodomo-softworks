#!/usr/bin/env python3
"""Build a static game catalogue for GitHub Pages."""
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "dist"
GAMES = ROOT / "games"

if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir()
for name in ("index.html", "style.css", "site.js"):
    shutil.copy2(ROOT / name, OUT / name)
(OUT / ".nojekyll").write_text("", encoding="utf-8")
catalogue = []
for manifest in sorted(GAMES.glob("*/game.json")):
    folder = manifest.parent
    info = json.loads(manifest.read_text(encoding="utf-8"))
    entry = info.get("entry", "index.html")
    if not isinstance(entry, str) or entry.startswith("/") or ".." in Path(entry).parts:
        raise ValueError(f"Unsafe entry path in {manifest}")
    if not (folder / entry).is_file():
        raise ValueError(f"Missing entry {entry} in {folder}")
    for field in ("title", "description", "emoji"):
        if not isinstance(info.get(field), str) or not info[field].strip():
            raise ValueError(f"Missing {field} in {manifest}")
    dst = OUT / "games" / folder.name
    shutil.copytree(folder, dst)
    catalogue.append({
        "id": folder.name,
        "title": info["title"],
        "description": info["description"],
        "emoji": info["emoji"],
        "url": f"games/{folder.name}/{entry}"
    })
(OUT / "games.json").write_text(json.dumps(catalogue, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Published {len(catalogue)} game(s)")
