/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * STARTER DEFAULT: mirrors the Hermes simple contact form (src/core/forms/presets.ts →
 * contactForm). The unit test apps-script/site-sync.test.ts fails if these fields drift from
 * the frontend form registered under `formId` in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'tarjouspyynto',
  name: 'Idän Sähköpalvelu Oy',
  senderName: 'Idän Sähköpalvelu – verkkosivujen lomake',
  subjectPrefix: 'Uusi sähkötyön tarjouspyyntö',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'tarjouspyynto',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (brand indigo). */
  accentColor: '#1c2550',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'service',
      label: 'Mitä työ koskee?',
      required: true,
      max: 200,
      options: { asennus: 'Sähköasennus', keskus: 'Keskus tai sähkösaneeraus', vika: 'Vika tai korjaus', kiinteisto: 'Kiinteistö tai yritys', muu: 'Jokin muu sähkötyö' },
    },
    {
      key: 'property',
      label: 'Kohde',
      required: true,
      max: 200,
      options: {
        omakotitalo: 'Omakotitalo',
        'vapaa-ajan-asunto': 'Mökki tai vapaa-ajan asunto',
        maatila: 'Maatila',
        taloyhtio: 'Rivi- tai kerrostaloyhtiö',
        toimitila: 'Yritys tai toimitila',
        muu: 'Muu kohde',
      },
    },
    { key: 'location', label: 'Kohteen paikkakunta tai kylä', required: true, min: 2, max: 120 },
    { key: 'message', label: 'Kuvaile työ', required: true, min: 10, max: 2000, type: 'long' },
    { key: 'timing', label: 'Toivottu ajankohta', max: 200, options: { pian: 'Mahdollisimman pian', 'kuukauden-sisalla': 'Kuukauden sisällä', myohemmin: 'Myöhemmin tai joustavasti' } },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
  ],
}
