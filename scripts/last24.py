"""Collect the rolling digest. Uses only Python's standard library."""
import concurrent.futures
import json
import re
import sys
import time
from datetime import timezone
from email.utils import parsedate_to_datetime
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

RANKING = "https://xpaiming.com/en/tweets"
FEEDS = [
    ("Top stories", "BBC", "https://feeds.bbci.co.uk/news/rss.xml"),
    ("Top stories", "NPR", "https://feeds.npr.org/1001/rss.xml"),
    ("World", "The Guardian", "https://www.theguardian.com/world/rss"),
    ("U.S.", "The Guardian", "https://www.theguardian.com/us-news/rss"),
    ("Business", "BBC", "https://feeds.bbci.co.uk/news/business/rss.xml"),
    ("Science", "The Guardian", "https://www.theguardian.com/science/rss"),
    ("Tech", "Ars Technica", "https://feeds.arstechnica.com/arstechnica/index"),
    ("Culture", "The Guardian", "https://www.theguardian.com/culture/rss"),
    ("Sports", "ESPN", "https://www.espn.com/espn/rss/news"),
]


def fetch(url):
    request = Request(url, headers={"User-Agent": "A2Drew Last24/1.0 (+https://a2drew.com/last-24/)"})
    with urlopen(request, timeout=25) as response:
        return response.read()


def plain(value):
    return " ".join(unescape(re.sub(r"<[^>]+>", " ", value)).split())


def stories(feed):
    section, source, url = feed
    root = ElementTree.fromstring(fetch(url))
    if root.find("channel") is None:
        raise ValueError("Expected an RSS channel")
    rows = []
    for item in root.findall("./channel/item"):
        try:
            date = parsedate_to_datetime(item.findtext("pubDate", ""))
            stamp = int(date.astimezone(timezone.utc).timestamp())
        except (TypeError, ValueError, OverflowError):
            continue
        link = item.findtext("link", "").strip()
        title = plain(item.findtext("title", ""))
        if title and urlsplit(link).scheme in ("http", "https"):
            summary = plain(item.findtext("description", "")).split(" Continue reading")[0]
            rows.append(dict(title=title, url=link, time=stamp, source=source,
                             section=section, summary=summary[:260].rsplit(" ", 1)[0] + "…" if len(summary) > 260 else summary))
    return rows


class RankingParser(HTMLParser):
    """Read the visible post rows, ignoring other links and page scripts."""
    def __init__(self):
        super().__init__()
        self.posts = []
        self.row = None
        self.field = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        if tag == "a" and "hot-row" in classes:
            match = re.fullmatch(r"https://x\.com/(\w+)/status/(\d{15,20})(?:\?.*)?", attrs.get("href", ""))
            if match:
                handle, post_id = match.groups()
                self.row = dict(url=f"https://x.com/{handle}/status/{post_id}", source="@"+handle,
                                time=((int(post_id) >> 22) + 1288834974657) // 1000,
                                title="", views="", meta="")
        if self.row is not None and tag == "div":
            self.field = next((key for css, key in (("t","title"), ("imp","views"), ("m","meta")) if css in classes), None)
        if tag == "small":
            self.field = None

    def handle_endtag(self, tag):
        if tag == "div":
            self.field = None
        if tag == "a" and self.row is not None:
            likes = re.search(r"likes\s+([\d,]+)", self.row.pop("meta"))
            self.row["likes"] = int(likes[1].replace(",", "")) if likes else None
            if self.row["title"] and self.row["views"]:
                self.posts.append(self.row)
            self.row = self.field = None

    def handle_data(self, data):
        if self.row is not None and self.field:
            self.row[self.field] += data


def posts():
    parser = RankingParser()
    parser.feed(fetch(RANKING).decode())
    if not parser.posts:
        raise ValueError("No ranked posts found")
    return parser.posts


def refresh(path):
    now = int(time.time())
    previous = json.loads(path.read_text()) if path.exists() else {}
    output = dict(updated=now, stories=[], posts=[], unavailable=[])
    with concurrent.futures.ThreadPoolExecutor(max_workers=9) as pool:
        jobs = [(feed[0], feed[1], "stories", pool.submit(stories, feed)) for feed in FEEDS]
        jobs.append(("X", "X", "posts", pool.submit(posts)))
        for section, source, key, job in jobs:
            try:
                rows = job.result()
            except Exception as error:
                print(f"{source} ({section}): {error}", file=sys.stderr)
                output["unavailable"].append(source + " (" + section + ")")
                rows = [r for r in previous.get(key, []) if key == "posts" or
                        (r["source"], r["section"]) == (source, section)]
            fresh = [r for r in rows if now - 86400 < r["time"] <= now]
            output[key].extend(fresh[:50])
    if len(output["unavailable"]) == len(jobs):
        raise RuntimeError("All sources failed")
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(output, ensure_ascii=False, separators=(",", ":")) + "\n")
    temp.replace(path)
    print(f'{len(output["stories"])} news items and {len(output["posts"])} ranked posts')


if __name__ == "__main__":
    refresh(Path(sys.argv[1] if len(sys.argv) > 1 else "public/last-24/feed.json"))
