/**
 * Verified company facts (docs/CONTENT_SOURCES.md, checked 8.12.2026). Pure data.
 */
export const company = {
  founded: 2018,
  /** Business ID granted 29.1.2018, trade register entry 9.2.2018 (PRH/YTJ). */
  registered: '9.2.2018',
  auxiliaryName: 'Idän Kiinteistöpalvelu',
  homeVillage: 'Tuupovaara',
  municipality: 'Joensuu',
  industry: 'Sähköasennus (TOL 43210)',
  tukes: {
    right: 'A',
    rightText: 'Sähköasennustyöt ja sähkölaitekorjaus (enintään 1000 V)',
    person: 'Sami Tuupanen',
    validity: 'Toistaiseksi',
    customerNo: '218975-001',
    municipality: 'Joensuu',
  },
  checked: '8.12.2026',
  ytjUrl: 'https://tietopalvelu.ytj.fi/yritys/2887852-8',
} as const

/** Unsplash photographers, credited in the footer (licence needs no credit, given anyway). */
export const photoCredits = ['Jimmy Nilsson Masth', 'Mark Kats', 'Toolmash Expo', 'mostafa mahmoudi', 'Marco Bicca', 'Sean C Davis', 'Frames For Your Heart', 'Hobi industri']
