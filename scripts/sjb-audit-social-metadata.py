"""Audit stored Bowl social exports, including images inside downloadable ZIPs.

Never changes issued artwork. Writes a receipt and cleaned candidate copies to
the requested temporary directory; refresh pointers only after pixel checks.
"""
import argparse
import concurrent.futures
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import subprocess
import requests
import zipfile

spec = importlib.util.spec_from_file_location("sjb_cleaner", Path(__file__).with_name("sjb-strip-ai-metadata.py"))
cleaner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cleaner)

ROOTS = ["src/assets/sjb-calendar", "src/assets/sjb-calendar-style", "src/assets/sjb-canva",
         "src/assets/sjb-sequence", "src/assets/sjb-sequences", "src/assets/sjb",
         "src/assets/sjb-el-gran-combo/canva", "public/sjb-canva"]
EXTENSIONS = (".jpg", ".jpeg", ".png", ".webp", ".zip", ".svg")

def picture_hashes(name, data):
    if name.lower().endswith(".zip"):
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            return {entry.filename: picture_hashes(entry.filename, archive.read(entry)) for entry in archive.infolist()}
    if name.lower().endswith((".png", ".jpg", ".jpeg", ".webp")):
        from PIL import Image
        with Image.open(io.BytesIO(data)) as image:
            return [image.size, hashlib.sha256(image.convert("RGBA").tobytes()).hexdigest()]
    return None

def audit(path, origin, output):
    result = {"path": str(path)}
    try:
        if path.name.endswith(".asset.json"):
            if not path.read_text().strip():
                return {"path": str(path), "status": "skipped", "reason": "Empty legacy placeholder; no downloadable file"}
            pointer = json.loads(path.read_text())
            name = pointer.get("original_filename", pointer["url"].split("/")[-1])
            if not name.lower().endswith(EXTENSIONS):
                return None
            url = pointer["url"]
            result["url"] = url
            raw = output / "raw" / str(path).removesuffix(".asset.json")
            raw.parent.mkdir(parents=True, exist_ok=True)
            if not raw.exists():
                try:
                    response = requests.get(url if url.startswith("https://") else origin + url, timeout=60)
                    response.raise_for_status()
                    if pointer.get("size") is not None and len(response.content) != pointer["size"]:
                        raise ValueError("Hosted file differs from original byte length")
                    raw.write_bytes(response.content)
                except Exception:
                    subprocess.run(["lovable-assets", "get", "--file", str(path), "--output", str(raw), "--overwrite"],
                                   check=True, capture_output=True, timeout=90)
            data = raw.read_bytes()
        else:
            name = path.name
            data = path.read_bytes()
        cleaned = cleaner.any_file(name, data)
        result.update(bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
                      metadata_removed=cleaned != data)
        if cleaned != data:
            if picture_hashes(name, data) != picture_hashes(name, cleaned):
                raise ValueError("Pixel preservation failed")
            destination = output / "cleaned" / str(path).removesuffix(".asset.json")
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_bytes(cleaned)
            result.update(cleaned_file=str(destination), pixels_preserved=True)
        result["status"] = "checked"
    except Exception as error:
        result.update(status="error", error=str(error))
    return result

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--origin", required=True)
    parser.add_argument("--output", required=True)
    args = parser.parse_args()
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    paths = sorted({p for root in ROOTS for p in Path(root).rglob("*")
                    if p.is_file() and (p.name.endswith(".asset.json") or p.name.lower().endswith(EXTENSIONS))})
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        rows = [r for r in pool.map(lambda p: audit(p, args.origin, output), paths) if r]
    report = {"scope": ROOTS, "checked": sum(r["status"] == "checked" for r in rows),
              "needs_cleanup": sum(r.get("metadata_removed", False) for r in rows),
              "skipped": sum(r["status"] == "skipped" for r in rows),
              "errors": sum(r["status"] == "error" for r in rows), "files": rows}
    (output / "receipt.json").write_text(json.dumps(report, indent=2))
    print(json.dumps({k: v for k, v in report.items() if k != "files"}))
    raise SystemExit(1 if report["errors"] else 0)