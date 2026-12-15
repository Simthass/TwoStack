"""Read-only SEO checks against a running build. No forms are submitted.
Usage: python3 scripts/check-seo.py http://localhost:4000
"""
import json
import sys
import urllib.request
import urllib.error
import urllib.parse
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

base = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4000').rstrip('/')
canonical_origin = 'https://twostack.lk'

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta, self.links, self.anchors, self.jsonld = {}, [], set(), []
        self.h1, self.title, self.in_title, self.in_json, self.buffer = 0, '', False, False, ''
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'h1': self.h1 += 1
        if tag == 'title': self.in_title = True
        if tag == 'meta': self.meta[a.get('name', a.get('property', ''))] = a.get('content', '')
        if tag == 'link': self.links.append(a)
        if tag == 'a' and a.get('href'): self.anchors.add(a['href'])
        if tag == 'script' and a.get('type') == 'application/ld+json': self.in_json, self.buffer = True, ''
    def handle_data(self, data):
        if self.in_title: self.title += data
        if self.in_json: self.buffer += data
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'script' and self.in_json:
            self.jsonld.append(json.loads(self.buffer))
            self.in_json = False

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl): return None
opener = urllib.request.build_opener(NoRedirect)
def fetch(path, host=None):
    headers = {'User-Agent': 'Googlebot'}
    if host: headers['Host'] = host
    try:
        with opener.open(urllib.request.Request(base + path, headers=headers), timeout=45) as r:
            return r.status, r.headers, r.read().decode('utf-8', errors='replace')
    except urllib.error.HTTPError as e:
        return e.code, e.headers, e.read().decode('utf-8', errors='replace')

status, _, xml = fetch('/sitemap.xml')
assert status == 200
urls = [e.text for e in ET.fromstring(xml).iter() if e.tag.endswith('}loc')]
assert len(urls) == len(set(urls)) and len(urls) > 10
paths = set()
for url in urls:
    u = urllib.parse.urlparse(url)
    assert u.scheme + '://' + u.netloc == canonical_origin, url
    paths.add(u.path or '/')
assert not any('pos-system-development' in p or '/studio' in p or 'whatsapp-ai-automation' in p for p in paths)
def schema_nodes(value):
    if isinstance(value, list):
        for item in value: yield from schema_nodes(item)
    elif isinstance(value, dict):
        if '@graph' in value: yield from schema_nodes(value['@graph'])
        else: yield value

anchors, titles = set(), set()
for path in sorted(paths):
    status, headers, html = fetch(path)
    assert status == 200, (path, status)
    page = Page(); page.feed(html)
    assert page.h1 == 1, (path, 'h1 count', page.h1)
    assert page.title and page.title not in titles, (path, 'missing/duplicate title')
    titles.add(page.title)
    assert page.meta.get('description'), (path, 'description')
    assert 'noindex' not in page.meta.get('robots', ''), (path, 'noindex')
    canonicals = [x['href'] for x in page.links if x.get('rel') == 'canonical']
    assert [url.rstrip('/') for url in canonicals] == [(canonical_origin + path).rstrip('/')], (path, canonicals)
    assert page.meta.get('og:url', '').rstrip('/') == (canonical_origin + path).rstrip('/'), (path, 'og:url')
    assert page.jsonld, (path, 'structured data')
    assert 'noindex' not in headers.get('x-robots-tag', '').lower(), (path, 'noindex header')
    if path.startswith('/services/'):
        nodes = list(schema_nodes(page.jsonld))
        services = [node for node in nodes if node.get('@type') == 'Service']
        webpages = [node for node in nodes if node.get('@type') == 'WebPage']
        assert len(services) == len(webpages) == 1, (path, 'service/page schema count')
        assert services[0].get('mainEntityOfPage', {}).get('@id') == webpages[0].get('@id'), (path, 'service/page connection')
        assert webpages[0].get('mainEntity', {}).get('@id') == services[0].get('@id'), (path, 'page/service connection')
        assert any(href.startswith('/services/') and href != path for href in page.anchors), (path, 'related service links')
    anchors.update(page.anchors)
    print('PASS', path)
for href in sorted(anchors):
    u = urllib.parse.urlparse(href)
    if u.netloc and u.netloc != 'twostack.lk': continue
    if u.scheme and u.scheme not in ('http', 'https'): continue
    path = u.path
    if not path.startswith('/') or path in paths: continue
    status, _, _ = fetch(urllib.parse.quote(path, safe='/%'))
    assert status == 200, ('broken internal link', href, status)
for path in ['/services/pos-system-development', '/definitely-not-a-page', '/blog/definitely-not-an-article', '/portfolio/definitely-not-a-project', '/portfolio/__proto__']:
    status, _, _ = fetch(path)
    assert status == 404, (path, status)
status, headers, _ = fetch('/services/whatsapp-ai-automation')
assert status == 308 and headers['location'].endswith('/services/whatsapp-ai-chatbot')
status, headers, _ = fetch('/services/ai-automation', 'www.twostack.lk')
assert status == 308 and headers['location'] == canonical_origin + '/services/ai-automation'
status, headers, html = fetch('/studio')
assert status == 200 and 'noindex' in headers.get('x-robots-tag', '')
status, _, robots = fetch('/robots.txt')
assert status == 200 and 'Sitemap: https://twostack.lk/sitemap.xml' in robots
assert 'Disallow: /\n' not in robots and 'Disallow: /services' not in robots
print(f'PASS: {len(paths)} sitemap pages, internal links, metadata, JSON-LD, redirects, 404s, Studio and robots.')
