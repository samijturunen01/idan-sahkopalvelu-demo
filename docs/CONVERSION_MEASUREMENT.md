# CONVERSION MEASUREMENT – Idän Sähköpalvelu Oy

Internal plan for the production site. **Nothing is tracked in the demo** (no analytics, pixels or
cookies). The events below are already emitted through the starter's `track()` no-op and become real
only in production with an approved, consent-based analytics setup.

## Primary conversion metric

- `form_submit_success` (form `tarjouspyynto`) – a qualified work request. Count it as an inquiry,
  not a sale. Confirmed jobs and revenue come from the company's own records.

## Secondary engagement metrics

| Event | Where it fires | Parameters (no personal data) |
|---|---|---|
| `phone_click` | header, hero, call bar, footer, cards, form | `location` |
| `email_click` | contact card, footer, mobile menu, form | `location` |
| `cta_click` | every "Pyydä tarjous" link, DIY selector choices | `location`, `label` |
| `service_interest` | service selector selection | `service` |
| `form_start` | first input in the form | `form` |
| `page_view` | each history entry | – |

## Micro vs. macro

- Micro: cta_click, service_interest, form_start, FAQ visits, Tukes register link clicks.
- Qualified inquiries: form_submit_success, phone calls (phone_click is only an attempt).
- Confirmed bookings / revenue: outside the website (company records).

## Implementation requirements

- GA4 (or a privacy-friendly alternative) via `site.config.ts → integrations.analytics` + `ANALYTICS_ID`,
  loaded only after consent; consent UI to be designed; privacy notice updated.
- Apps Script form backend + invisible Turnstile (production only).

## Baseline

- No website existed, so there is no traffic or conversion baseline. Directory listings (Finder,
  Fonecta) are the only current discovery channel.
- No lab speed baseline was measured for the demo (Master Prompt §15); real-user speed can be followed
  after launch.

## Future optimisation opportunities

- Hero headline and slogan wording (brand line vs. service-first headline).
- Form length: test making "Kohde" optional vs. required.
- DIY selector → CTA click-through.
- Mobile call bar usage vs. form usage.
- Effect of a Google Business Profile and reviews (once they exist) on inquiries.
