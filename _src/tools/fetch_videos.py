"""Fetch the latest videos of the Teacher Coffy YouTube channel into videos.json.

Run by .github/workflows/youtube.yml (GitHub's servers can reach YouTube).
Uses only the public channel page and the public RSS feed: no API key needed.
If anything fails, the existing videos.json is left untouched.
"""
import json, re, sys, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone

HANDLE = "leonardkouassi283"
MAX_VIDEOS = 6
# Videos never shown on the website (older personal videos)
EXCLUDE = {"TbC4px1Cd4I", "JFsSWXqmi78"}
OUT = "videos.json"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.9", "Cookie": "CONSENT=YES+1; SOCS=CAI"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def channel_id():
    try:
        with open(OUT, encoding="utf-8") as f:
            cid = json.load(f).get("channel_id")
            if cid:
                return cid
    except (OSError, ValueError):
        pass
    html = get("https://www.youtube.com/@%s" % HANDLE)
    for pat in (r'<link rel="canonical" href="https://www\.youtube\.com/channel/(UC[\w-]{22})"',
                r'"externalId":"(UC[\w-]{22})"', r'"channelId":"(UC[\w-]{22})"'):
        m = re.search(pat, html)
        if m:
            return m.group(1)
    raise RuntimeError("channel id not found on the channel page")


def main():
    cid = channel_id()
    feed = get("https://www.youtube.com/feeds/videos.xml?channel_id=" + cid)
    ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
    root = ET.fromstring(feed)
    videos = []
    for e in root.findall("a:entry", ns):
        if len(videos) >= MAX_VIDEOS:
            break
        if e.findtext("yt:videoId", namespaces=ns) in EXCLUDE:
            continue
        link = e.find("a:link", ns)
        videos.append({
            "id": e.findtext("yt:videoId", namespaces=ns),
            "title": (e.findtext("a:title", namespaces=ns) or "").strip(),
            "published": e.findtext("a:published", namespaces=ns),
            "short": "/shorts/" in (link.get("href", "") if link is not None else ""),
        })
    if not videos:
        print("feed has no videos; keeping the current file")
        return
    data = {"channel_id": cid, "videos": videos}
    try:
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)
        if old.get("videos") == videos and old.get("channel_id") == cid:
            print("no new videos")
            return
    except (OSError, ValueError):
        pass
    data["updated"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("wrote %d videos" % len(videos))


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # never break the site: keep the old file
        print("could not update videos:", exc)
        sys.exit(0)
