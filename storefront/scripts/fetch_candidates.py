"""Fetch CC0/public-domain watch photo candidates from Openverse for curation."""

import json
import os
import urllib.parse
import urllib.request

QUERIES = [
    "wristwatch",
    "watch",
    "watch dial",
    "pocket watch",
    "watch face",
    "watches",
    "watch strap",
    "clock watch time",
    "analog watch",
    "watch movement",
]

UA = {"User-Agent": "zmanix-curation/1.0"}
OUT = "/home/ubuntu/watch_candidates"


def search(query: str, page: int) -> list[dict]:
    params = urllib.parse.urlencode(
        {
            "q": query,
            "license": "cc0,pdm",
            "page_size": "20",
            "page": str(page),
            "size": "medium,large",
        }
    )
    req = urllib.request.Request(f"https://api.openverse.org/v1/images/?{params}", headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.load(resp)["results"]


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    seen: set[str] = set()
    manifest: list[dict] = []
    for query in QUERIES:
        for page in (1, 2):
            try:
                results = search(query, page)
            except Exception as exc:  # noqa: BLE001
                print("search failed", query, page, exc)
                continue
            for r in results:
                if r["id"] in seen:
                    continue
                seen.add(r["id"])
                if min(r.get("width") or 0, r.get("height") or 0) < 600:
                    continue
                manifest.append(
                    {
                        "id": r["id"],
                        "title": r["title"],
                        "creator": r.get("creator"),
                        "license": r["license"],
                        "license_url": r.get("license_url"),
                        "source": r.get("source"),
                        "landing": r.get("foreign_landing_url"),
                        "url": r["url"],
                        "attribution": r.get("attribution"),
                    }
                )
    print("candidates:", len(manifest))
    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=2)

    for i, item in enumerate(manifest):
        path = os.path.join(OUT, f"{i:03d}.jpg")
        if os.path.exists(path):
            continue
        try:
            req = urllib.request.Request(item["url"], headers=UA)
            with urllib.request.urlopen(req, timeout=60) as resp:
                data = resp.read()
            with open(path, "wb") as fh:
                fh.write(data)
        except Exception as exc:  # noqa: BLE001
            print("download failed", i, exc)


if __name__ == "__main__":
    main()
