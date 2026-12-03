# LAUNCH.md — Alojamento Montalegre

Production launch plan. Work through phases in order. Each phase has a prompt you can paste directly into Claude Code.

**Hosting:** Cloudflare Workers, static assets (free plan; Vercel's free plan doesn't allow commercial sites)  
**Live:** https://alojamentomontalegre.pt (indexing blocked until launch)  
**Main domain:** https://alojamentomontalegre.pt — `alojamentomontalegre.com` 301s to it  
**Repo:** https://github.com/pedroalves-dv/alojamento-montalegre

---

## What's already done

- All 5 pages built and rendering (Home, Casa do Moinho, Casa de Campo O Castelo, Região, Contacto)
- Real property photos in place — no Unsplash placeholders
- All written content complete (PT + EN): descriptions, FAQ, region guide, amenities
- OG images generated per page and locale, as ~100 KB JPEGs (small enough for WhatsApp previews)
- `src/pages/robots.txt.ts` blocks crawlers until the `ALLOW_INDEXING=true` env var is set at build time
- Favicon SVG with dark-mode switching + ICO fallback, and `apple-touch-icon.png` (180 px) for iPhones
- Security headers in `public/_headers` (nosniff, referrer policy, no framing, HSTS for one year)

**Pre-launch review ✅ (2026-11-02):** W3C validator 0 errors on every page type; Lighthouse
mobile 100 in accessibility, best practices and SEO (SEO checked with indexing on); all internal
and external links working; keyboard navigation checked; a house page prints on 2 pages with
all amenities, address and phone. Mobile LCP ~2.9 s on Lighthouse-style slow 4G at 3× DPR,
CLS 0. Re-run Lighthouse and the validator after the new photos go in.

**SEO pass ✅ (2026-11-02):**
- Casa de Campo O Castelo now uses its registered name (RNET, Google profile) everywhere,
  at `/pt/casa-de-campo-o-castelo`, with the register's address spelling.
- English pages have English addresses: `/en/region`, `/en/contact` (the credits page is now `/pt/legal`, `/en/legal`)
  (`pagePaths` in `src/i18n/index.ts`). Old addresses 301 in `public/_redirects`.
- Titles and descriptions within Google's display limits; "Gerês" in place of "Barroso";
  plain words ("casa de férias", "holiday accommodation") in the hero, taglines and headings.
- No "turismo rural" for the site as a whole: Casa do Moinho is Alojamento Local, and AL
  can't present itself as a tourism-enterprise type (TER). **Ask the accountant** before
  using the term; Casa de Campo O Castelo (TER) may.
- Structured data: the site-wide `LocalBusiness` (a third "place" with a made-up pin) is gone.
  Home pages carry `WebSite` (site name in results); each house is one `LodgingBusiness` with
  the same `@id` in both languages and `sameAs` to its Google profile / Booking.com listing.
- Internal links: região → the houses (per section + "Onde Ficar em Montalegre"), house →
  região and the other house.
- `/` → `/pt` is now a 301. Hreflang lives in each page's `<head>` only, not the sitemap.
- Still to do with the new photos: alt text and descriptive file names for every photo.

**Design and copy polish ✅ (2026-12-02):**
- Desktop nav: exactly one current item (Casas only on the two house pages), on a pale green
  pill that slides to the new item between pages (CSS view transition, no JS). Hover shows a
  fainter pill.
- Menus: the phone menu's Casas list slides open (same as the FAQ); the desktop Casas dropdown
  drifts up as it opens and now fades out on close. All off with reduced motion.
- Text wrapping: small headings balanced, paragraphs avoid one-word last lines.
- Titles: Gerês in the English home title ("Holiday House & Rooms near Gerês"); Portuguese
  titles and headings in sentence case; every title is "page | Alojamento Montalegre".
- The "reply within 24 hours" promise is gone everywhere until the owners confirm a reply time
  (question in `docs/private/owner-questions.md`).
- Tried and dropped: sections fading up on scroll, blurred photo previews, a new 404 page, an
  inverted language toggle, and the logo mark as favicon (unreadable at 16px; the house icon stays).

---

## Phase 1 — Code polish ✅ (done in the Astro port, 2026-10-20)

The site was ported from Next.js to Astro (static output). Along the way: hardcoded strings
moved to messages, unused config removed, photos normalised (`npm run images`) and
optimised at build time (AVIF/WebP), and the review's bug list fixed.

---

## Phase 2 — RNET registration numbers

**What:** Portuguese law requires each house's registration number on the website. The two
houses are registered differently:

- **Casa do Moinho** is *Alojamento Local* (DL 128/2014): number ends in `/AL`.
- **Casa de Campo O Castelo** is an *Empreendimento Turístico* — Turismo no Espaço Rural, "Casa de Campo"
  (DL 39/2008), per its Alvará de Autorização de Utilização n.º 15/10 (Câmara de Montalegre,
  2010). Its number is an **RNET** number from Turismo de Portugal, not the alvará number and not
  an `/AL` number. Look it up on the public register https://rnt.turismodeportugal.pt (RNET →
  search concelho Montalegre), or ask the operating company's accountant. Shown on the site as
  `RNET n.º <number>`.

- ✅ Casa do Moinho: `120536/AL`
- ✅ Casa de Campo O Castelo: `RNET n.º 5723` (see [legal/README.md](legal/README.md))

**To add it:** set `licenseNumber: "<number>"` on Casa de Campo O Castelo in `src/data/properties.ts` and run
`npm run build`. It then shows up in the footer and in the house's "Check-in & Informações"
section automatically.

---

## Phase 3 — Real contact info + booking URLs

- ✅ Site phone / WhatsApp: `+351 935 663 060` (`src/config.ts`)
- ✅ Casa do Moinho: Booking.com link + score, Google reviews link
- ✅ Casa de Campo O Castelo: Google reviews link
- ✅ Casa de Campo O Castelo: bookings on the landline `+351 276 511 237` only, no WhatsApp (owner's
  choice: `whatsappMessage: null`). Its page, its contact card and its schema use the landline;
  the site-wide footer keeps the main mobile / WhatsApp.
- [ ] Casa de Campo O Castelo Booking.com URL / score / review count, if listed (now `null`: button hidden)
- [ ] Airbnb URLs for either house, if listed (now `null`)

All in `src/data/properties.ts`. After changing a number, run `npm run build` and test the
WhatsApp button, the phone link and the booking button on a phone.

---

## Phase 4 — Pre-launch domain connection

**What:** Connect the real domain and flip the indexing switch.

Order matters for SEO: domain first, then a single address, then indexing — once, at launch.

**Done (2026-11-02): `alojamentomontalegre.pt` is the main address.** Registered at OVH,
nameservers on Cloudflare (`elaine` / `jim`), DNSSEC off.
- ✅ Custom domain `alojamentomontalegre.pt` on the Worker (`routes` in `wrangler.jsonc`). DNS
  record and certificate were created automatically.
- ✅ `www.alojamentomontalegre.pt`: proxied `AAAA www 100::` + Redirect Rule → apex (301, path and
  query kept).
- ✅ `.pt` mail: receives only, through Email Routing (see Email below); sends nothing, `_dmarc` `p=reject`.
- ✅ `alojamentomontalegre.com` (apex + `www`): proxied `AAAA 100::` records + Redirect Rule →
  `https://alojamentomontalegre.pt${path}` (301, query kept). Its email routing is unchanged.
- ✅ `"workers_dev": false`; Always Use HTTPS on both zones.
- ✅ Min TLS 1.2 on both zones.
- ✅ DNSSEC on the `.pt`: signed by Cloudflare, DS record at OVH (DS records tab: key tag 2371,
  flag 257, algorithm 13). **If the `.pt` ever leaves Cloudflare, delete that DS record at OVH
  first**, or the domain stops resolving.
- ✅ WHOIS: the .pt registry already hides a private holder's details (owner fields are blank),
  so OVH's "Data protection" panel is empty for `.pt` — nothing to do.
- [ ] At OVH, optional: cancel the MX Plan / Zimbra and the OVH DNS zone on the `.pt` (unused now).

**Careful:** a deploy detaches every custom domain that is not in `wrangler.jsonc` `routes`, and
deletes its DNS record. That briefly took `.com` offline during the switch (2026-11-02, ~5 min).
Never add the `.com` back to `routes`: it only needs its `AAAA 100::` record for the redirect.

**At launch (when the site is final, new photos in):**
1. Worker → Settings → Build → Variables and secrets → Add `ALLOW_INDEXING` = `true`.
   It is a **build** variable — robots.txt is generated at build time.
2. Redeploy: Deployments → latest → Retry build, or
   `git commit --allow-empty -m "trigger redeploy" && git push`. Then run
   `python3 scripts/audit-live.py --live`: it checks that `robots.txt` now says `Allow: /` and links the
   sitemap, plus redirects, canonicals, headers and assets. All green → Phase 5.

**If you still own `alojamentodomoinho.pt`:**
- At your `.pt` registrar, set up URL forwarding (301) from `alojamentodomoinho.pt` → `https://alojamentomontalegre.pt`
- This recaptures any remaining bookmarks or old backlinks

**Pre-launch audit ✅ (2026-10-21, on the .com before the .pt switch — re-run on the .pt before launch):**
- `npm run build`: 0 errors, 0 warnings.
- Every indexable page has a canonical, `pt-PT` / `en` / `x-default` hreflang and `og:url` on
  `https://alojamentomontalegre.com`; `/creditos`, the 404 page and `/` are `noindex`.
- Sitemap: 10 URLs (5 pages × 2 locales), all on the domain, with hreflang pairs.
- Live: `http://` and `www` → 301 to the apex (query kept); `/` → 302 to `/pt`;
  `/pt/regiao/` → 307 to `/pt/regiao`; unknown URL → 404; OG images 200.
- `robots.txt` serves `Disallow: /`.
- JSON-LD: LocalBusiness telephone set; each house has its street address and phone.

**Re-run on the .pt ✅ (2026-12-02, after the legal page / footer / owner-facts push): 44/44.**
`http`/`www`/`.com` → apex 301 with path and query; `/` → `/pt` 301; the old credits and Portuguese
English addresses 301 to `/legal`, `/en/region`, `/en/contact`, `/…/casa-de-campo-o-castelo`; trailing
slash redirects; unknown URL 404; `robots.txt` `Disallow: /`; sitemap 10 URLs on the .pt, no `/legal`;
every indexable page has its own canonical, `og:url` and `pt-PT`/`en`/`x-default` hreflang, no FAQPage,
the complaints-book badge, no `.com` links; `/legal` is `noindex` without canonical; security headers;
OG images, badge and icons 200. Right after a deploy, Cloudflare's cache can serve the old page for a
minute: re-check a failure before chasing it.

Re-run before launch day only if the code changes a lot in the meantime.

---

## Phase 5 — Google Search Console + structured data audit

**What:** Submit the site to Google and verify all rich snippet data is valid.

**Manual steps:**
1. Go to https://search.google.com/search-console
2. Add property → URL prefix → `https://alojamentomontalegre.pt`
3. Verify via DNS TXT record (easiest since you control the registrar already)
4. Submit sitemap: Sitemaps → Add → `https://alojamentomontalegre.pt/sitemap-index.xml`

Done (`src/lib/schema.ts`): each house is a `LodgingBusiness` with `numberOfRooms`,
`amenityFeature`, `checkinTime`/`checkoutTime` and `priceRange` (from properties.ts), and
`sameAs` links to its Google profile and Booking.com listing. There is no site-wide
`LocalBusiness`: Alojamento Montalegre is a shared website, not a place; the home pages carry
`WebSite` markup instead. No `FAQPage` markup (removed 2026-12-02): since 2023 Google shows FAQ
rich results only for government and health sites; the visible FAQ stays. Not `VacationRental`: Google only uses it for its
partner programme, and it needs listing ids we don't have. Each house's search title and
description are `seo` in properties.ts.
No `aggregateRating`: the scores come from Booking.com, and Google doesn't allow ratings
sourced from other sites. What's left is validating the live
URLs at https://search.google.com/test/rich-results once the domain is connected.

---

## Phase 6 — Google Business Profile (manual, no Claude Code)

**What:** The profiles that show in Google Maps and the local panel. **Both already exist and are
owned by the family** — Casa do Moinho (uncle) and Casa de Campo O Castelo (aunt). Don't create
new ones: a duplicate splits the reviews and can get both suspended.

**Check each profile (about 15 minutes each):**
- **Name** exactly the real name: `Casa do Moinho`, `Casa de Campo O Castelo`. Nothing added
  (no "— Alojamento Montalegre"): Google suspends profiles with extra words in the name.
- **Website**, at launch: the house's own page,
  `https://alojamentomontalegre.pt/pt/casa-do-moinho` / `…/pt/casa-de-campo-o-castelo`.
- **Address and phone** the same as on the site. O Castelo: Terreiro do Açougue n.º 1,
  5470-250 Montalegre, `276 511 237`. Moinho: Cambeses do Rio, 5470-041, `935 663 060`.
- **Category:** e.g. *Holiday home* (Moinho), *Country house* or *Guest house* (O Castelo).
- **Description:** can say "perto do Gerês"; for the Moinho, avoid "turismo rural" (see the
  SEO pass note above).
- **Photos:** add the new ones once taken.
- If Restaurante O Castelo has its own profile, that's fine: the rooms and the restaurant are
  separate businesses in the same building.

**Ongoing:** ask guests for a Google review (the Moinho has only 4; review count matters most
in Maps) and answer every review.

---

## Phase 7 — Booking platform listings (ongoing, manual)

**Booking.com (if not yet listed):**
1. Register at https://join.booking.com
2. Fill out property details — use the descriptions and amenities from properties.ts
3. In listing → website: link to the specific property page
4. Once live, get the listing URL → update `booking.url` in properties.ts (Phase 3)

**Airbnb (if not yet listed):**
1. Register at https://www.airbnb.com/host/homes
2. Same process — fill in details from properties.ts
3. Add website URL to listing
4. Once live, update `airbnbUrl` in properties.ts

**Regional directories (free backlinks, worth 30 min each):**
- CM Montalegre: https://www.cm-montalegre.pt — email to request tourism listing
- Terras de Barroso: search for their tourism portal, submit via contact form
- Visit Trás-os-Montes: similar submission

---

## Email

The site shows no email address on purpose: bookings go by phone / WhatsApp.

**`.pt` (2026-12-02, Cloudflare → Email Routing):**
- `info@alojamentomontalegre.pt` → the Moinho holder's own Gmail (the inbox on the RNAL register): the
  site's general address (2026-12-02), in the footer, on the contact page and in the privacy notice. João
  is the site's main contact (also the footer's phone / WhatsApp and the header's WhatsApp button).
- `moinho@alojamentomontalegre.pt` → the same inbox. It was on the legal page for a few hours on
  2026-12-02, then replaced by `info@`; kept on so nothing bounces. Delete it in a few months.
- Catch-all off: any other address bounces.
- DNS: Cloudflare's 3 MX records, DKIM `cf2024-1._domainkey`, SPF `v=spf1 include:_spf.mx.cloudflare.net ~all`
  (was a null MX and `v=spf1 -all`), `_dmarc` `p=reject` unchanged.
- [x] João verified the address; routing rule live (2026-12-02).
- [ ] Test: send a message to `info@` from another address (not his Gmail) and ask João if it arrived.
- [ ] Optional, later: "Send mail as" `moinho@` in his Gmail, with "reply from the same address the
  message was sent to", through an SMTP service that signs DKIM for the .pt (keeps `p=reject`). Not
  through smtp.gmail.com: that needs DMARC relaxed.
- O Castelo: phone only (no email in use).

**`.com` (Cloudflare → Email Routing):**
- `info@alojamentomontalegre.com` → forwarded to `alojamentomontalegre@gmail.com` (created for the
  business, not in use yet). Catch-all is off: mail to any other address is dropped.
- Nothing sends mail *from* the domain.
- ✅ DMARC `p=reject` (2026-10-21): `_dmarc` TXT `v=DMARC1; p=reject;`. Mail claiming to be from
  @alojamentomontalegre.com is rejected, which blocks fake "confirm your booking" emails.
  Forwarding *to* Gmail is not affected.

**When the family wants a professional address** (e.g. `reservas@`), the free route is:
1. Email Routing rule `reservas@` → the Gmail they actually read (uncle: the Casa do Moinho Gmail).
2. In that Gmail: Settings → Accounts → "Send mail as" `reservas@alojamentomontalegre.com`.
3. **Before sending from it**, update DNS or Gmail's mail will be rejected by our own DMARC:
   - SPF: `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all`
   - Optionally relax DMARC to `p=none` for a few weeks, check nothing legitimate fails, then back to `p=reject`.

Google Workspace (~€7/user/month) only if they want a separate inbox.

---

## Before launch — on-site visit

To check in person, then add to `src/data/properties.ts` (and the photos with `npm run images`).
Indexing stays off until all of this is done.

**Casa de Campo O Castelo** (4 rooms, 70 €/room/night, no pets: already on the site)
- [ ] Each room: beds (2 singles, or a double?), view, anything special. Then add a room list to the page.
  The RNET register only gives 4 rooms / 8 guests; no Booking.com listing to check. Ask the aunt.
- [ ] Phone: the Google profile shows 276 518 125; the site and RNET say 276 511 237. Ask the aunt which
  one guests should call, then make Google and the site agree.
- [ ] Photos of each room, the bathrooms, the terrace and the restaurant.
- [x] `casa-do-castelo/0.jpg` removed (2026-12-02): Google Lens's only exact matches were two Expresso
  articles (2016, 2019), uncredited, so a press photo we can't license. The house's own `1.jpg` is the cover now.

**Casa do Moinho** (5 rooms, 10 guests)
- [x] Bed layout: 5 double bedrooms, each with its own bathroom (RNAL, Booking.com "5 full beds" and
  Montes de Laboreiro agree). On the page as "5 quartos de casal" (`roomsLabel`).
- [x] Address: kept as "Cambeses do Rio, Montalegre, 5470-041" (2026-12-02). The register's street
  (Rua Porto Escuro) isn't how anyone finds the house; the map pin shows the exact spot.
- [ ] New photos (exterior, every bedroom, bathrooms, kitchen, living room with the fireplace).

**Policies** (João, by phone, 2026-12-02)
- [ ] Cancellation. Booking.com: "partially refundable", paid in full when booking, 50% fee on any
  cancellation or no-show (the fee goes to the owner; Booking.com only takes its commission). Direct:
  the Moinho takes a 50% deposit (confirmed). The FAQ's "free up to 14 days before arrival, then the
  first night" may have been written by us — no channel shows it. Kept for now; confirm with both
  owners (questions in `docs/private/owner-questions.md`).
- [x] Moinho: no pets (site said welcome; fixed), free parking (added to amenities), children welcome,
  no smoking (inside; outside on the veranda is fine). Booking.com score updated to 9.2 (5 reviews).
- [x] Minimum stay: 2 nights at both houses (Moinho: Booking.com; O Castelo: the aunt's rule, heating);
  Moinho 5 nights in July and August (Booking.com). João to confirm he wants 5; if not, change
  Booking.com first, then the site.
- [ ] Listing fixes, via Montes de Laboreiro – Animação Turística, Lda (they manage the Moinho's
  Booking.com listing and also sell it on montesdelaboreiro.pt): Booking.com: children allowed, free
  parking. Their site: check-in 16:00–22:00 / check-out 08:00–11:00 like Booking.com and ours (theirs
  says 15:00–23:30 / until 10:00). No pets and no smoking are right on both. Message drafted 2026-12-02.
- [ ] Moinho liability insurance: he has a policy; add it to the AL registration (RNAL shows
  "Sem informação"). Nothing needed on the site.
- [ ] O Castelo: open questions for the owner in `docs/private/owner-questions.md`.
- [ ] Re-check both Booking.com and Google scores in `properties.ts` before launch and each January
  (they're typed in by hand).

---

## Final launch checklist

Run through this before announcing the live domain publicly:

### Contact & links
- [ ] Phone number is real and click-to-call works on mobile
- [ ] WhatsApp button opens chat to real number (test on phone)
- [ ] Booking.com links open real listings (or buttons hidden if null)
- [ ] Availability form on Casa do Moinho opens WhatsApp with dates and guests filled in (test on phone)

### Legal
- [x] RNET number(s) visible in footer
- [x] Complaints book: the DGC's badge in `public/complaints-book/` (white, recoloured from its black file) in the
  footer of every page, linked to livroreclamacoes.pt (DL 156/2005 art. 5.º-B(2)) — 2026-12-02
- [x] Legal page `/pt/legal`, `/en/legal` (was the credits page; old addresses 301), linked from
  every footer ("Privacidade · Informação legal · Créditos das imagens"). Sections: privacy,
  complaints book, dispute resolution, image credits.
- [x] Privacy notice written (2026-12-02). Retention states criteria, not a fixed period (GDPR art.
  13(2)(a)): the owners keep no deletion schedule, so the notice promises none.
- [ ] Guest ID at check-in, and the privacy notice's "Durante a estadia" paragraph: open, details in
  `docs/private/owner-questions.md` (not in git).
- [x] Dispute resolution: CNIACC first (Montalegre has no regional centre), then the other
  general centres, from `src/data/legal.ts` (Lei 144/2015 art. 18, Lei 63/2019). Recheck the centres' list each January.
- [ ] Owners: each operator (Casa do Moinho's AL holder; A Toucinheira, Lda for O Castelo) is
  registered on livroreclamacoes.pt, and the paper complaints book and its notice are at each house
- [x] Cookie notice in footer is accurate (no cookies; Google Maps only on click)

### Technical
- [x] Security review (2026-12-02): static site, no third-party scripts, the WhatsApp form only opens the
  visitor's own app (nothing to spam through), headers live, no secrets in git. Build tools updated;
  `npm audit`: 0 (`ws` overridden to 8.23 for wrangler's dev server).
- [ ] Tabled: 2FA on our Cloudflare, GitHub and OVH accounts; OVH transfer lock on the `.pt`.
- [ ] Domain connected, SSL green (`https://`)
- [ ] `ALLOW_INDEXING=true` set as a Worker build variable, after the domain is live
- [ ] `npm run build` passes with no errors
- [ ] No console errors on any page (open DevTools in Chrome)
- [ ] Site loads in under 3s on mobile — test at https://pagespeed.web.dev

### SEO
- [ ] `alojamentomontalegre.pt/sitemap-index.xml` lists all pages correctly
- [ ] `alojamentomontalegre.pt/robots.txt` allows crawling
- [ ] Sitemap submitted to Google Search Console
- [ ] Google Business Profile created for both properties

### Content
- [ ] All FAQ answers confirmed accurate with your aunt/uncle
- [ ] Property descriptions verified (capacities, amenities, details)
- [ ] Images loading and sharp (no broken images)

### Print
- [ ] Ctrl+P on a property page shows clean print layout (navbar/footer hidden, key info visible)

---

## Files reference

| Purpose | File |
|---|---|
| Site URL, phone, WhatsApp | `src/config.ts` |
| Property data | `src/data/properties.ts` |
| FAQ content | `src/data/faq.ts` |
| Region content | `src/data/regiao.ts` |
| Page titles / descriptions / OG text | `src/data/seo.ts` (house pages: `seo` in `src/data/properties.ts`) |
| All PT / EN UI strings | `src/i18n/pt.json`, `src/i18n/en.json` |
| Photos (masters) | `src/assets/images/` — add new ones with `npm run images -- <folder>` |
| Sitemap | `@astrojs/sitemap` in `astro.config.mjs` (generates `sitemap-index.xml`) |
| Robots | `src/pages/robots.txt.ts` |
| OG images | `src/pages/og/[locale]/[page].jpg.ts` |
| Structured data (WebSite, houses, breadcrumbs) | `src/lib/schema.ts` |
| Complaints book link, arbitration centres | `src/data/legal.ts` |
| Page paths per language (`/pt/regiao` ↔ `/en/region`) | `src/i18n/index.ts` (`pagePaths`) |
| Redirects (`/` → `/pt`, old addresses), cache headers | `public/_redirects`, `public/_headers` |
| Live-site audit (redirects, SEO tags, headers, assets) | `scripts/audit-live.py` (`--live` after launch) |

---

*Last updated: 2026-12-02*
