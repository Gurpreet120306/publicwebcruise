import base64
from collections import Counter
import hashlib
import io
import re
import zipfile
from pathlib import Path, PurePosixPath
from PIL import Image, ImageDraw

root = Path("design-exports")
assets = Path("public/assets")
rows = []
seen = {}
production = {}
for archive in sorted(Path(r"D:\figma").glob("webcruise*.zip")):
    with zipfile.ZipFile(archive) as source:
        for entry in source.infolist():
            name = PurePosixPath(entry.filename)
            if name.is_absolute() or ".." in name.parts or any(":" in part or "\\" in part for part in name.parts) or name.suffix != ".svg":
                raise ValueError(entry.filename)
            target = root / archive.stem / name
            target.parent.mkdir(parents=True, exist_ok=True)
            if not target.resolve().is_relative_to(root.resolve()):
                raise ValueError(target)
            data = source.read(entry)
            if not target.exists():
                with target.open("xb") as file:
                    file.write(data)
            elif target.read_bytes() != data:
                raise ValueError(f"Existing export differs: {target}")
            svg = data.decode("utf-8")
            dimensions = re.search(r'viewBox="([^"]+)"', svg)
            rasters = re.findall(r'href="data:image/(?:png|jpeg|webp);base64,([^"]+)"', svg)
            duplicates = 0
            for raster in rasters:
                digest = hashlib.sha256(raster.encode()).hexdigest()
                duplicates += digest in seen
                seen.setdefault(digest, entry.filename)
            structure = Counter(re.findall(r"<(path|g|linearGradient|radialGradient|mask|clipPath|filter|text)\b", svg))
            fonts = sorted(set(re.findall(r'font-family="([^"]+)"', svg)))
            summary = ", ".join(f"{element}: {count}" for element, count in sorted(structure.items()))
            unsafe = bool(re.search(r"<(?:script|foreignObject)\b|\son\w+\s*=|href=[\x22\x27](?!#|data:)", svg, re.I))
            scene = re.match(r"(\d+) · ", name.name)
            category = "Scene layout" if scene else "Reference board or component state"
            if archive.stem == "webcruise (8)" and name.parts[0] == "Desktop" and scene and rasters:
                if scene[1] not in {"19", "20"}:  # same source art as 03 and 01 respectively
                    production[scene[1]] = rasters[0]
            if archive.stem == "webcruise (7)" and scene:
                variants = {
                    "01": ["sunrise", "day", "sunset", "night"],
                    "02": ["clear", "cloudy", "rain", "fog", "storm", "snow", "wind"],
                }.get(scene[1])
                if variants:
                    production.update(zip(variants, rasters, strict=True))
            rows.append(f"| {archive.name} | {entry.filename} | {category} | {dimensions[1] if dimensions else 'Unavailable'} | {len(rasters)} ({duplicates} shared) | {summary} | {", ".join(fonts) or "Outlined or absent"} | {'Review required' if unsafe else 'Local references'} |")
sheet = Image.new("RGB", (1000, 150 * ((len(production) + 3) // 4)), "#101e25")
draw = ImageDraw.Draw(sheet)
for index, (name, payload) in enumerate(sorted(production.items())):
    with Image.open(io.BytesIO(base64.b64decode(payload, validate=True))) as image:
        for width in (768, 1536):
            variant = image.convert("RGB")
            variant.thumbnail((width, 1100))
            variant.save(assets / f"{name}-{width}.webp", "WEBP", quality=82)
        preview = image.copy()
        preview.thumbnail((242, 120))
        x, y = index % 4 * 250, index // 4 * 150
        sheet.paste(preview, (x, y))
        draw.text((x + 3, y + 122), name, fill="white")
sheet.save(root / "scene-contact-sheet.png")
Path("docs/ASSET_INVENTORY.md").write_text(
    "# Asset inventory\n\nScene numbers and names identify the intended sections. SVGs include outlined lettering and embedded raster art. Production extracts the scene photographs into responsive WebP files and reconstructs text and controls in HTML. Shared counts compare embedded raster payloads against previous entries. Flagged SVGs are retained as references. See Design Mapping for missing resources.\n\n"
    "| Archive | Original file | Category | ViewBox | Embedded rasters (shared) | SVG structure | Fonts | Reference inspection |\n"
    "| --- | --- | --- | --- | --- | --- | --- | --- |\n" + "\n".join(rows) + "\n",
    encoding="utf-8",
)
print(len(rows), "exports;", len(production), "production images")
