"""Curate CC0 watch photography into the storefront's public image set.

Sources are Openverse results limited to CC0 / public-domain-mark works, manually
reviewed so that no third-party brand marks or trademarked case designs appear.
"""

import json
import os

from PIL import Image

SRC = "/home/ubuntu/watch_candidates2"
DEST = "/home/ubuntu/repos/zmanix/public/products"
CREDITS = "/home/ubuntu/repos/zmanix/src/data/credits.json"

# slug -> list of (candidate index, role)
SELECTION: dict[str, list[int]] = {
    "nova-38": [105, 8],
    "eclipse-40": [136, 64],
    "aurora-rose": [138],
    "heritage-1918": [76, 98],
    "expedition-42": [129],
    "luna-32": [29],
    "terra-wood": [55, 25],
    "pacific-dive": [42],
    "cobalt-40": [40],
    "monolith-44": [102],
    "riviera-nato": [119],
    "vintage-gold-34": [108],
    "onyx-slim": [23],
}

HERO = {"hero-1": 129, "hero-2": 138, "collection-men": 40, "collection-women": 108}

SIZE = 1200


def cover(im: Image.Image, size: int) -> Image.Image:
    im = im.convert("RGB")
    w, h = im.size
    scale = max(size / w, size / h)
    im = im.resize((max(size, int(w * scale)), max(size, int(h * scale))), Image.LANCZOS)
    w, h = im.size
    left = (w - size) // 2
    top = int((h - size) * 0.42)
    return im.crop((left, top, left + size, top + size))


def wide(im: Image.Image, w: int = 1800, h: int = 1000) -> Image.Image:
    im = im.convert("RGB")
    iw, ih = im.size
    scale = max(w / iw, h / ih)
    im = im.resize((max(w, int(iw * scale)), max(h, int(ih * scale))), Image.LANCZOS)
    iw, ih = im.size
    return im.crop(((iw - w) // 2, int((ih - h) * 0.4), (iw - w) // 2 + w, int((ih - h) * 0.4) + h))


def detail(im: Image.Image, size: int) -> Image.Image:
    im = cover(im, size)
    box = int(size * 0.8)
    off = (size - box) // 2
    return im.crop((off, off, off + box, off + box)).resize((size, size), Image.LANCZOS)


def main() -> None:
    manifest = json.load(open(os.path.join(SRC, "manifest.json"), encoding="utf-8"))
    os.makedirs(DEST, exist_ok=True)
    credits: list[dict] = []

    def record(idx: int, filename: str) -> None:
        r = manifest[idx]
        credits.append(
            {
                "file": f"/products/{filename}",
                "title": r["title"],
                "creator": r.get("creator") or "Unknown",
                "license": r["license"].upper(),
                "licenseUrl": r.get("license_url") or "https://creativecommons.org/publicdomain/zero/1.0/",
                "source": r.get("foreign_landing_url") or r["url"],
                "provider": r.get("source"),
            }
        )

    for slug, idxs in SELECTION.items():
        for n, idx in enumerate(idxs, start=1):
            im = Image.open(os.path.join(SRC, f"{idx:03d}.jpg"))
            name = f"{slug}-{n}.jpg"
            cover(im, SIZE).save(os.path.join(DEST, name), quality=88, optimize=True)
            record(idx, name)
        im = Image.open(os.path.join(SRC, f"{idxs[0]:03d}.jpg"))
        name = f"{slug}-{len(idxs) + 1}.jpg"
        detail(im, SIZE).save(os.path.join(DEST, name), quality=88, optimize=True)
        record(idxs[0], name)

    for name, idx in HERO.items():
        im = Image.open(os.path.join(SRC, f"{idx:03d}.jpg"))
        filename = f"{name}.jpg"
        wide(im).save(os.path.join(DEST, filename), quality=86, optimize=True)
        record(idx, filename)

    json.dump(credits, open(CREDITS, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("images:", len(os.listdir(DEST)), "credits:", len(credits))


if __name__ == "__main__":
    main()
