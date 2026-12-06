"""Audit of the live site (docs/LAUNCH.md, Phase 4). Read-only GET requests; no dependencies.

    python3 scripts/audit-live.py            # before launch: expects robots.txt to block crawling
    python3 scripts/audit-live.py --live     # after ALLOW_INDEXING=true: expects Allow + Sitemap

Right after a deploy, Cloudflare's cache can serve the old page for a minute: re-run before
chasing a failure. The "content checks" section tests facts as of 2026-12-02; update it when they change.
"""
import json, re, sys, urllib.request, urllib.error

BASE = "https://alojamentomontalegre.pt"
UA = {"User-Agent": "prelaunch-audit/1.0"}
results = []


def check(name, ok, detail=""):
    results.append((ok, name, detail))


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


raw = urllib.request.build_opener(NoRedirect)


def fetch(url, follow=False):
    req = urllib.request.Request(url, headers={**UA, "Cache-Control": "no-cache"})
    try:
        r = (urllib.request.urlopen if follow else raw.open)(req, timeout=30)
        return r.status, dict(r.headers), r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read().decode("utf-8", "replace")


def redirect(src, dst, code=301):
    s, h, _ = fetch(src)
    loc = h.get("Location") or h.get("location") or ""
    if loc.startswith("/"):
        loc = BASE + loc
    check(f"{src} → {dst}", s == code and loc == dst, f"{s} {loc}")


# Redirects
redirect("http://alojamentomontalegre.pt/pt", BASE + "/pt")
redirect("https://www.alojamentomontalegre.pt/pt/regiao?x=1", BASE + "/pt/regiao?x=1")
redirect("https://alojamentomontalegre.com/pt/contacto?x=1", BASE + "/pt/contacto?x=1")
redirect("https://www.alojamentomontalegre.com/en", BASE + "/en")
redirect(BASE + "/", BASE + "/pt")
for old, new in [("/pt/creditos", "/pt/legal"), ("/en/credits", "/en/legal"), ("/en/creditos", "/en/legal"),
                 ("/en/regiao", "/en/region"), ("/en/contacto", "/en/contact"),
                 ("/pt/casa-do-castelo", "/pt/casa-de-campo-o-castelo"), ("/en/casa-do-castelo", "/en/casa-de-campo-o-castelo")]:
    redirect(BASE + old, BASE + new)
s, h, _ = fetch(BASE + "/pt/regiao/")
check("trailing slash /pt/regiao/ redirects", s in (301, 307, 308) and (h.get("Location") or h.get("location", "")).rstrip("/").endswith("/pt/regiao"), f"{s} {h.get('Location') or h.get('location')}")
s, _, _ = fetch(BASE + "/pt/nao-existe")
check("unknown URL → 404", s == 404, str(s))

# robots + sitemap
LIVE = "--live" in sys.argv
s, _, body = fetch(BASE + "/robots.txt")
if LIVE:
    check("robots.txt allows crawling and links the sitemap", s == 200 and "Allow: /" in body and "Sitemap: " + BASE + "/sitemap-index.xml" in body, body.strip().replace("\n", " | "))
else:
    check("robots.txt blocks crawling (pre-launch)", s == 200 and "Disallow: /" in body, body.strip().replace("\n", " | "))
s, _, idx = fetch(BASE + "/sitemap-index.xml")
check("sitemap-index.xml 200", s == 200, str(s))
s, _, sm = fetch(BASE + "/sitemap-0.xml")
locs = re.findall(r"<loc>([^<]+)</loc>", sm)
check("sitemap: 10 URLs, all on the .pt, no /legal", len(locs) == 10 and all(l.startswith(BASE) for l in locs) and not any("/legal" in l for l in locs), f"{len(locs)} URLs")

# Pages
indexable = ["/pt", "/en", "/pt/casa-do-moinho", "/en/casa-do-moinho", "/pt/casa-de-campo-o-castelo",
             "/en/casa-de-campo-o-castelo", "/pt/regiao", "/en/region", "/pt/contacto", "/en/contact"]
for p in indexable + ["/pt/legal", "/en/legal"]:
    s, h, html = fetch(BASE + p)
    canon = re.search(r'<link rel="canonical" href="([^"]+)"', html)
    og = re.search(r'<meta property="og:url" content="([^"]+)"', html)
    robots = re.search(r'<meta name="robots" content="([^"]+)"', html)
    hreflangs = set(re.findall(r'hreflang="([^"]+)"', html))
    types = re.findall(r'"@type":"([A-Za-z]+)"', html)
    problems = []
    if s != 200: problems.append(f"status {s}")
    if p.endswith("/legal"):
        # noindex pages carry no canonical / og:url on purpose (no mixed signals)
        if not robots or "noindex" not in robots.group(1): problems.append("legal page not noindex")
        if canon or og: problems.append("canonical/og:url on a noindex page")
    else:
        if not canon or canon.group(1) != BASE + p: problems.append(f"canonical {canon and canon.group(1)}")
        if not og or og.group(1) != BASE + p: problems.append(f"og:url {og and og.group(1)}")
        if robots and "noindex" in robots.group(1): problems.append("noindex on an indexable page")
        if not {"pt-PT", "en", "x-default"} <= hreflangs: problems.append(f"hreflang {sorted(hreflangs)}")
    if "FAQPage" in types: problems.append("FAQPage still present")
    if "livroreclamacoes.pt/inicio" not in html: problems.append("no complaints-book badge")
    if "alojamentomontalegre.com" in html: problems.append(".com mentioned in page")
    check(f"page {p}", not problems, "; ".join(problems) or f"JSON-LD: {sorted(set(types) & {'WebSite','LodgingBusiness','BreadcrumbList'})}")
    if p == "/pt":
        hdr = {k.lower(): v for k, v in h.items()}
        for name in ["strict-transport-security", "content-security-policy", "x-frame-options",
                     "x-content-type-options", "referrer-policy", "permissions-policy"]:
            check(f"header {name}", name in hdr, hdr.get(name, "missing"))

# Content checks (facts as of 2026-12-02)
_, _, moinho = fetch(BASE + "/pt/casa-do-moinho")
check("Moinho: pets not allowed in structured data", '"petsAllowed":false' in moinho)
# Read the page as visible text: the fact tiles put the number and its label in separate tags
moinho_text = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", moinho))
check("Moinho: 5 quartos de casal / free parking / 9.2", all(x in moinho_text for x in ["5 quartos de casal", "Estacionamento gratuito", "9.2"]))
_, _, legal = fetch(BASE + "/pt/legal")
check("legal: privacy, CNIACC, CNPD, info@", all(x in legal for x in ['id="privacy"', "cniacc.pt", "cnpd.pt", "info@alojamentomontalegre.pt"]))
_, _, contact = fetch(BASE + "/pt/contacto")
check("contact: info@ card, no commission claims", "info@alojamentomontalegre.pt" in contact and "comiss" not in contact.lower())
check("legal: no pending [A confirmar] text", "A confirmar" not in legal and "<mark" not in legal)

# Assets
for a in ["/complaints-book/white-positive.png", "/og/pt/home.jpg", "/og/en/casa-de-campo-o-castelo.jpg", "/apple-touch-icon.png", "/favicon.ico"]:
    s, h, _ = fetch(BASE + a)
    check(f"asset {a}", s == 200, f"{s} {h.get('Content-Type') or h.get('content-type')}")

ok = sum(r[0] for r in results)
for good, name, detail in results:
    print(("PASS " if good else "FAIL ") + name + (f"  [{detail}]" if detail and not good else ""))
print(f"\n{ok}/{len(results)} passed")
sys.exit(0 if ok == len(results) else 1)
