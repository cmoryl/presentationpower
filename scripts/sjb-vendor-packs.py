#!/usr/bin/env python3
"""Build public, foldered vendor ZIPs from the exact current Bowl PNG pointers.

No artwork is resized or recompressed. Export metadata is removed without changing
pixels, every declared dimension is checked, and no archive is delivered partially.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import shutil
import tempfile
import zipfile

import requests
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/lib/sjb-vendor-packs.json"


def load_metadata_cleaner():
    path = ROOT / "scripts/sjb-strip-ai-metadata.py"
    spec = importlib.util.spec_from_file_location("sjb_metadata", path)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Cannot load {path}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.any_file


def language(code: str) -> str:
    return "English" if code == "en" else "Espanol"


def archive_name(pack: dict, item: dict) -> str:
    return f"{pack['folder']}/{language(item['lang'])}/{item['group']}/{item['file']}"


def read_source(session: requests.Session, origin: str, item: dict, clean) -> tuple[bytes, str]:
    pointer_path = ROOT / item["source"]
    pointer = json.loads(pointer_path.read_text())
    response = session.get(origin.rstrip("/") + pointer["url"], timeout=60)
    response.raise_for_status()
    source = response.content
    with Image.open(io.BytesIO(source)) as image:
        if image.size != (item["width"], item["height"]):
            raise ValueError(f"Dimension mismatch for {item['source']}: {image.size}")
        source_pixels = image.tobytes()
    cleaned = clean(item["file"], source)
    with Image.open(io.BytesIO(cleaned)) as image:
        if image.size != (item["width"], item["height"]) or image.tobytes() != source_pixels:
            raise ValueError(f"Pixel verification failed for {item['source']}")
    return cleaned, hashlib.sha256(cleaned).hexdigest()


def readme(pack: dict, rows: list[dict]) -> str:
    lines = [
        "TRANSPERFECT SAN JUAN BOWL — OUTSIDE VENDOR ARTWORK",
        "",
        pack["title"],
        pack["summary"],
        "",
        f"STATUS: {pack['status']}",
        pack["releaseNote"],
        "",
        "Files are grouped by language and use. PNG pixels match the current saved artwork;",
        "only export metadata has been removed. No missing sizes have been invented.",
        "",
        f"LIVE CANVA: {pack['canva']}",
        "",
        "CONTENTS",
    ]
    for row in rows:
        lines.append(f"- {row['archive']} — {row['width']} × {row['height']} px — {row['note']}")
    return "\n".join(lines) + "\n"


def write_pack(path: Path, pack: dict, files: dict[str, bytes], rows: list[dict]) -> None:
    with zipfile.ZipFile(path, "w", zipfile.ZIP_STORED) as archive:
        archive.writestr(f"{pack['folder']}/README.txt", readme(pack, rows))
        buffer = io.StringIO()
        writer = csv.DictWriter(buffer, fieldnames=["archive", "language", "use", "width", "height", "sha256", "note"])
        writer.writeheader()
        for row in rows:
            writer.writerow({key: row[key] for key in writer.fieldnames})
        archive.writestr(f"{pack['folder']}/manifest.csv", buffer.getvalue())
        for row in rows:
            archive.writestr(row["archive"], files[row["archive"]])


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--origin", default="http://localhost:8080")
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    packs = json.loads(DATA.read_text())["packs"]
    clean = load_metadata_cleaner()
    session = requests.Session()
    session.headers["User-Agent"] = "Mozilla/5.0 (compatible; TransPerfect-Bowl-Vendor-Pack/1.0)"

    with tempfile.TemporaryDirectory(prefix="sjb-vendor-build-") as temporary:
        staging = Path(temporary)
        all_rows: list[dict] = []
        outputs: dict[str, Path] = {}
        for pack in packs:
            files: dict[str, bytes] = {}
            rows: list[dict] = []
            for item in pack["items"]:
                content, digest = read_source(session, args.origin, item, clean)
                name = archive_name(pack, item)
                files[name] = content
                rows.append({
                    "archive": name,
                    "language": language(item["lang"]),
                    "use": item["group"],
                    "width": item["width"],
                    "height": item["height"],
                    "sha256": digest,
                    "note": item["note"],
                })
            output = staging / f"sjb-vendor-{pack['id']}-complete.zip"
            write_pack(output, pack, files, rows)
            outputs[pack["id"]] = output
            all_rows.extend(rows)
            print(f"Built {output.name}: {len(rows)} PNGs")

        combined = staging / "sjb-vendor-two-artwork-families-complete.zip"
        with zipfile.ZipFile(combined, "w", zipfile.ZIP_STORED) as archive:
            for pack in packs:
                with zipfile.ZipFile(outputs[pack["id"]]) as source:
                    for info in source.infolist():
                        archive.writestr(info, source.read(info.filename))
            archive.writestr("START-HERE.txt",
                "TRANSPERFECT SAN JUAN BOWL — TWO ARTWORK FAMILIES\n\n"
                "Open 01-team-vs or 02-el-gran-combo-pre-game. Each folder has its own README, manifest,\n"
                "and language/use subfolders. Nine current PNGs are included; no missing sizes are invented.\n"
                "El Gran Combo promotions still require EGC, Corp. approval; public access is not release approval.\n"
            )
            buffer = io.StringIO()
            fields = ["archive", "language", "use", "width", "height", "sha256", "note"]
            writer = csv.DictWriter(buffer, fieldnames=fields)
            writer.writeheader()
            writer.writerows(all_rows)
            archive.writestr("manifest.csv", buffer.getvalue())
        outputs["all"] = combined
        print(f"Built {combined.name}: {len(all_rows)} PNGs")

        # Read every archive fully before exposing any output.
        for output in outputs.values():
            with zipfile.ZipFile(output) as archive:
                bad = archive.testzip()
                if bad:
                    raise ValueError(f"CRC failure in {output.name}: {bad}")
        args.output.mkdir(parents=True, exist_ok=True)
        for output in outputs.values():
            shutil.copy2(output, args.output / output.name)


if __name__ == "__main__":
    main()
