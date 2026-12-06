"""Fetch CC0 / commercial-safe sound effects from the Openverse audio API (no key needed).

Usage:
  python fetch_sfx.py whoosh --out public/audio/sfx --n 3 --min-ms 300 --max-ms 1500
  python fetch_sfx.py "button click" "riser" "cinematic hit" --out public/audio/sfx --license cc0
Writes <out>/<slug>-<i>.mp3 and appends to <out>/CREDITS.json (title, creator, license, source url).
Previews are 128 kbps mp3: fine for drafts/reels, check the license (cc0 safest; 'by' needs attribution).
"""
import argparse, json, os, re, sys, urllib.parse, urllib.request

API = "https://api.openverse.org/v1/audio/"
UA = {"User-Agent": "rox-motion-graphics/1.0"}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("queries", nargs="+")
    ap.add_argument("--out", default="sfx")
    ap.add_argument("--n", type=int, default=2)
    ap.add_argument("--min-ms", type=int, default=0)
    ap.add_argument("--max-ms", type=int, default=6000)
    ap.add_argument("--license", default="cc0", help="cc0 | by | any-commercial")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    cpath = os.path.join(a.out, "CREDITS.json")
    credits = json.load(open(cpath)) if os.path.exists(cpath) else []
    for q in a.queries:
        p = {"q": q, "page_size": 20, "extension": "mp3"}
        if a.license == "any-commercial": p["license_type"] = "commercial"
        else: p["license"] = a.license
        d = json.load(get(API + "?" + urllib.parse.urlencode(p)))
        slug = re.sub(r"\W+", "-", q.lower()).strip("-")
        got = 0
        for r in d.get("results", []):
            dur = r.get("duration") or 0
            if not (a.min_ms <= dur <= a.max_ms) or not r.get("url"): continue
            fn = f"{slug}-{got+1}.mp3"
            try:
                open(os.path.join(a.out, fn), "wb").write(get(r["url"]).read())
            except Exception as e:
                print("skip", r["title"], e); continue
            credits.append({"file": fn, "query": q, "title": r["title"], "creator": r["creator"],
                            "license": f'{r["license"]} {r.get("license_version","")}', "ms": dur,
                            "page": r.get("foreign_landing_url")})
            print(f"{fn:28} {dur:6}ms  {r['title'][:40]} | {r['creator']} | {r['license']}")
            got += 1
            if got >= a.n: break
        if not got: print("no match for", q)
    json.dump(credits, open(cpath, "w"), indent=1)

main()
