# CONVERSION STRATEGY – Idän Sähköpalvelu Oy

Internal document, 8.12.2026. Verified facts: `docs/CONTENT_SOURCES.md`. Assumptions are marked (A).

## Business model

A small electrical contractor (osakeyhtiö since 2018, home Tuupovaara, Joensuu) doing electrical
installation and appliance repair up to 1000 V (Tukes right A). Work is quoted or agreed per job;
customers contact by phone (only verified channel: 040 843 9271) or email. No online presence
existed apart from directory listings, so every visitor the site gets is a lead that currently has
no place to land.

## Primary customer segments (A)

| Segment | Needs | Concerns / objections |
|---|---|---|
| Homeowners in the countryside (Tuupovaara, Joensuu region) | new sockets, lights, sauna heater/stove connection, outdoor lighting, renovation electrics | "Can I do it myself?", price, is the contractor legitimate, will someone come this far |
| Holiday-home owners | cottage electrics, winter safety, faults found on arrival | distance, scheduling, kotitalousvähennys at a holiday home |
| Farms | production buildings, yard lighting, heating posts | a contractor who knows rural sites, invoicing |
| Housing companies, businesses (aux name Idän Kiinteistöpalvelu) | common areas, outdoor lighting, repairs | Y-tunnus/VAT invoicing, register check, documentation |

## Verified strengths

- Registered in the Tukes toiminnanharjoittajarekisteri, right A (≤ 1000 V installation and repair),
  named responsible person Sami Tuupanen, valid indefinitely.
- Limited company since 2018, VAT-registered, home in Tuupovaara.

## Goals

- **Primary:** work / quote request through the form (`/yhteystiedot#lomake`), with service
  preselection from every service CTA (`?palvelu=`). Chosen because a one-person contractor is often
  on site and cannot answer the phone; a written description (object, location, job) gives a better
  lead than a missed call.
- **Secondary:** phone call (header, hero, sticky mobile bar, closing CTAs, contact card), email,
  Tukes register check (trust), reading the FAQ (qualification), services exploration.

## Customer journey

1. Hero: what (sähkötyöt: asennukset, keskukset, viat), who (registered contractor), where
   (Tuupovaara) + CTA and phone in the first screen.
2. Service selector: pick the job type → see typical tasks → CTA with the service preselected.
3. Trust: the Tukes register card + Tukes's four-step buyer checklist.
4. "Saanko tehdä itse?": answers the most common pre-purchase question with Tukes facts and turns
   "you may not do this yourself" into a CTA.
5. Area & customer groups, price principle and kotitalousvähennys → closing CTA.

## Main conversion barriers (current digital presence)

- No website, no Google Business Profile, no social media: the company is invisible in local search
  except directory pages that show turnover data but no services.
- No description of services, area or how to order; no way to send a job description.
- No trust signals visible anywhere, although a strong one exists (Tukes registration).

## Recommended improvements (implemented)

- Clear service structure (4 areas) with example tasks and service-specific CTAs.
- Tukes register card with a direct link to the public register.
- DIY selector with Tukes facts; FAQ about inspection records, contracts, kotitalousvähennys.
- Short, qualifying form (job type, object type, location, description, timing, name, phone; email
  optional), alternative contacts next to it.
- Sticky call bar on phones; click-to-call everywhere.

## Conversion hypotheses (to measure, not promises)

- Showing the Tukes registration near the CTAs increases quote requests from comparison shoppers.
- The DIY selector converts "can I do it myself?" researchers into callers/requesters for fixed
  installations.
- Requiring location and object type yields better-qualified leads (fewer out-of-area requests).
- A Google Business Profile linked to the site would add a large share of local discovery.

## Measurement

See `docs/CONVERSION_MEASUREMENT.md`.
