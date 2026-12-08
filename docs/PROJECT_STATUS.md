# PROJECT STATUS – Idän Sähköpalvelu Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Idän Sähköpalvelu Oy (Y-tunnus 2887852-8), kotipaikka Tuupovaara, Joensuu |
| Original website | none – `idansp.fi` serves only the Arkku.net hosting placeholder (2020); no content |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/idan-sahkopalvelu-demo |
| Live demo | https://samijturunen01.github.io/idan-sahkopalvelu-demo/ |
| Starter | Hades Design Technical Starter v2.4.1 (`package.json → hadesStarter`), initialised 2026-12-08 |

## Project-specific requirements and user instructions

- Master Prompt (`C:\VERKKOSIVUT\Prompt.md`), Apollo package, no extra module. Brief: "Existing website: None", location Tuupovaara.
- Research 8.12.2026: PRH/YTJ API, Tukes register, Finder/Fonecta, Google Maps (preload method), Facebook (signed-in Chrome), web search → `docs/CONTENT_SOURCES.md`.
- No Google Business Profile, no Facebook/Instagram, no reviews, no hours, no logo, no photos.
- No logo → concept mark + wordmark (requires customer approval). No photos → licensed Unsplash stock, tagged "Kuvituskuva".
- Unsplash: search pages browsed in Chrome (reading the page DOM; a fetch to Unsplash's internal API was blocked by the permission classifier and not retried); thumbnails reviewed as contact sheets; no photo reused from other demos (`grep` of all sibling ASSET_PROVENANCE files).

## Conversion strategy

Details: `docs/CONVERSION_STRATEGY.md`. Mainly households / holiday homes / farms in and around
Tuupovaara, plus housing companies and businesses (aux name Idän Kiinteistöpalvelu). Primary goal:
work/quote request (`/yhteystiedot#lomake`, `?palvelu=` preselection). Secondary: phone 040 843 9271
(header, hero, mobile call bar, every closing CTA), email, Tukes register check, FAQ.
Key trust signal: the verified Tukes register row (right A, vastuuhenkilö Sami Tuupanen).

## Brand kit (concept – the company has no logo or colours)

- **Logo colours:** none exist. Concept mark `public/brand/mark.svg` (also `favicon.svg`): a geometric
  Ä whose two dots are yellow insulators joined by a wire, on a night-indigo tile; `mark-light.svg`
  for dark backgrounds.
- **Tokens** (`src/styles/index.css`): `night #141a38` (winter dusk over the eastern vaara – main
  colour, theme-color, hero/footer), `night-2 #1c2550`, `night-3 #2c3870`, `night-4 #3b4a8c`
  (hills, surfaces, focus ring), `volt #ffc62b` (signal yellow: the Ä dots, insulators, sun, primary
  CTAs), `volt-soft #ffe08a` (hover), `volt-deep #7a5200` (derived for text/marks on paper, 6.3:1),
  neutrals tinted to the indigo: `paper #f5f4ef`, `snow #fbfbf8`, `frost #e9e9f0`, `line #d5d6e0`,
  `ink #141a38`, `slate #4a5072` (7.1:1 on paper), `haze #aab1d6` / `cloud #c9cde6` (text on night).
- **Fonts:** Saira variable (weights 600–800; squared, technical letterforms like equipment labels and
  switchgear markings) for display and the wordmark; IBM Plex Sans variable for body (engineering
  sans, full Finnish support). Weight-only files (Saira 33 kB) for speed.
- **Motif:** the two dots of the Ä = two insulators on a pole cross-arm, joined by a wire: eyebrow
  dots, list bullets (dot–wire–dot), the selector tab dots, the pole line along every page header,
  the sagging-wire divider, and the hero/closing panorama.
- **Brand in the wild:** none found (no vehicle, signage or workwear photos online).
- **Voice:** no owner-written text exists. Rural consumer audience → plain, practical, "me" for the
  company, the reader addressed with *sinä*; facts cited from Tukes/Vero rather than claims. Slogan
  written for the demo: "Sähkötyöt turvallisesti, idästä käsin." (plays on the name; to approve).

## Creative direction – "Idän linja" (the eastern line)

- Concept: a rural power line runs over the vaara hills of Tuupovaara towards the eastern sunrise;
  the name "Idän" (of the East) and the Ä dots as insulators.
- Hero composition:
  - Material inventory: 0 authentic photos; 7 licensed stock photos (2400 px) usable only as
    illustrations; no logo; verified facts: Tukes right A, Y-tunnus, 2018, Tuupovaara, phone.
  - Material in the hero? Stock is no proof of the company's work → brand-led hero.
  - Strongest material: the verified Tukes registration + the place (Tuupovaara, the east).
  - Candidates: (A) typography-led: eyebrow, H1, lead, CTAs, fact chips, then a wide SVG panorama
    band of the vaara with the power line and the rising sun; (B) text over the full-bleed stock photo
    of a snowy road with power poles; (C) text left, stock electrician photo right.
  - Chosen: **A**. B lost: a stock landscape as the first impression implies "our area/our work" and
    needs a heavy scrim; the photo's crop on phones loses the poles. C lost: a stock person reads as
    the company's staff (misleading) and it is the default split layout. No enlargement relevant.
- Signature hero moment "Linja syttyy": on a fresh home load the wires draw pole to pole towards the
  east (stroke-dashoffset, 0.42 s per span, staggered 0.16 s), each pole's two insulators pop to yellow
  as the current arrives, the sun rises behind the hills (1.3 s); `endIntro()` at 1.55 s. CSS only;
  text never animated; reduced motion shows the final state.
- Scroll reveals: photos wipe open left→right (clip-path, like current along a wire), the wire divider
  draws itself, order steps rise 18 px. Nothing hides text without JS.
- Selectors: service selector (hover preview after 100 ms, mouse only; tabs keep one height);
  "Saanko tehdä itse?" (6 jobs, Tukes facts, click/keyboard only, no hover change).
- Recurring patterns (night page headers with the pole line, closing CTA with the panorama) were chosen
  for this concept; the selector/form engineering follows the Kiinteistö-Expertti Masa project.

## Current phase

Phase 13–14 – deployment and handover.

## Completed

- Research (`docs/CONTENT_SOURCES.md`), concept brand kit, favicon, OG image (rendered from HTML with
  the site fonts), theme-color.
- Pages: Etusivu, Palvelut (4 areas, anchors, steps), Usein kysyttyä (9 Q&A, FAQPage JSON-LD),
  Yritys (Tukes register card, company facts), Yhteystiedot (form first, phone/email cards, billing),
  Tietosuojaseloste, 404.
- Work request form `tarjouspyynto` (demo transport), `apps-script/Site.js` mirrored (sync test green).
- Docs: strategy, measurement, sources, provenance, image replacements, customer report MD + PDF.
- Tests: `tests/site/idan-sahkopalvelu.spec.ts` (selector heights, hover preview, DIY selector, form
  first, preselect, demo submit sends nothing, contact links, Tukes link, intro plays/ends/no replay,
  H1+CTA in first screen at 1366×768/1280×720/390×844/360×740, word breaks 320–1366 px).

## Remaining (production, if purchased)

- Customer confirmations (CONTENT_SOURCES → "Content to confirm"): services, area, phone/email,
  contact person, concept mark + slogan.
- Own photos (IMAGE_REPLACEMENT_LIST).
- Production domain (idansp.fi already registered), Apps Script deployment, Turnstile widget
  (`npm run turnstile -- create`), `FORM_ENDPOINT`, `TURNSTILE_SITE_KEY`, privacy retention decision +
  notice approval, optional consent-based analytics. Recommend creating a Google Business Profile.

## Design decisions

- Light paper base with night sections (hero, DIY selector, headers, closing CTA, footer).
- No map: the registered address is an apartment (residential) and there is no customer location.
- No reviews, no rating, no live open status: none exist / no published hours.
- No prices: none published; price principle + kotitalousvähennys (Vero, 2026–27 figures) instead.
- Grids default to `minmax(0,1fr)` (components layer) so long words never widen a column.

## Known issues

- None open. `npm audit` reports 1 low-severity advisory in a dev dependency (no runtime impact).

## Asset permissions

- Stock: Unsplash License (free commercial use). Brand assets: created for the demo. Fonts: OFL.
- Tukes/Vero facts are paraphrased with source links; no third-party logos are used.

## Testing status

- `npm run validate` green on 8.12.2026: lint, typecheck, 141 unit tests, build, check-dist
  (0 errors/0 warnings), secrets, Playwright 140 passed / 2 skipped (hover tests on mobile).
- review:shots at 1440/390/320: no overflow, no console errors; images inspected.

## Deployment status

Deployed 8.12.2026 via GitHub Actions (CI + Deploy green). Pages source = GitHub Actions;
`DEPLOY_ENABLED=true` on this repository only. Live check: all routes 200, unknown URL 404, noindex,
"Konseptidemo" in the footer, no console errors and no overflow at 1366 and 390 px, intro plays and
ends, `?palvelu=` preselect works, demo form shows "Demoversio – viestiä ei lähetetty.".

## Next recommended action

Present the demo and the PDF report; collect the confirmations listed above.
