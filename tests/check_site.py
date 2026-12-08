"""Check local static-site references before publishing."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote


ROOT = Path(__file__).resolve().parents[1]


class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.tabs = set()
        self.panels = set()

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if attributes.get("id"):
            self.ids.add(attributes["id"])
        if attributes.get("data-tab"):
            self.tabs.add(attributes["data-tab"])
        if attributes.get("data-panel"):
            self.panels.add(attributes["data-panel"])
        for key in ("href", "src"):
            if attributes.get(key):
                self.links.append(attributes[key])


parser = SiteParser()
parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
assert parser.tabs == parser.panels == {"home", "training", "examples", "sources"}

for link in parser.links:
    url = urlsplit(link)
    if url.scheme or url.netloc:
        continue
    if url.path:
        target = ROOT / unquote(url.path)
        assert target.is_file(), f"Missing local file: {link}"
    if url.fragment and (not url.path or url.path == "index.html"):
        assert url.fragment in parser.ids, f"Missing fragment target: {link}"

print(f"Static site OK: {len(parser.links)} references, {len(parser.tabs)} tabs")
