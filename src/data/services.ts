/**
 * Service areas. Verified scope: Tukes right A – "sähköasennustyöt ja sähkölaitekorjaus (enintään
 * 1000 V)" – and the main line of business 43210 Sähköasennus. The areas and example tasks below are
 * typical work within that scope and must be confirmed by the customer (docs/CONTENT_SOURCES.md).
 *
 * Pure data: imported by src/routes.ts (also loaded by Node and Playwright).
 */
export interface Service {
  id: string
  /** Short label for tabs and navigation. */
  short: string
  title: string
  lead: string
  tasks: readonly string[]
  /** Why it matters / a verified fact for the customer. */
  note: string
  /** Value of the form's "Mitä työ koskee?" option (?palvelu=…). */
  formValue: string
  image: string
  imageAlt: string
}

export const services: readonly Service[] = [
  {
    id: 'asennukset',
    short: 'Sähköasennukset',
    title: 'Sähköasennukset kotiin, mökille ja tiloihin',
    lead: 'Uudet pistorasiat, valaisimet ja kytkimet, kiinteästi kytkettävät laitteet ja ulkovalot – asennettuna ja tarkastettuna niin, että lopputulos on turvallinen ja säädösten mukainen.',
    tasks: [
      'Pistorasioiden, kytkinten ja valaisinten lisäykset ja siirrot',
      'Kiukaiden, liesien ja muiden kiinteiden laitteiden kytkennät',
      'Ulko- ja pihavalaistus sekä ulkopistorasiat',
      'Uudet sähköryhmät ja kaapeloinnit',
    ],
    note: 'Tukesin mukaan tavallinen sähkönkäyttäjä ei saa tehdä kiinteitä sähköasennuksia – ei edes vaihtaa kiinteää pistorasiaa tai valokatkaisijaa.',
    formValue: 'asennus',
    image: 'julkisivu',
    imageAlt: 'Asentaja poraa puuverhoillun talon seinää asennustyön aikana.',
  },
  {
    id: 'keskukset',
    short: 'Keskukset ja saneeraus',
    title: 'Sähkökeskukset ja sähkösaneeraukset',
    lead: 'Vanhan talon sähköt ajan tasalle: ryhmäkeskuksen uusiminen tai laajennus, vikavirtasuojaus ja vanhojen johdotusten korvaaminen, kun taloon tulee uusia laitteita tai remontti on edessä.',
    tasks: [
      'Ryhmäkeskusten uusiminen ja laajennukset',
      'Vikavirtasuojien lisääminen',
      'Vanhojen johdotusten ja asennusten uusiminen',
      'Sähkötyöt remontin yhteydessä',
    ],
    note: 'Kun keskus uusitaan tai sähköjä muutetaan laajemmin, asennukset tarkastetaan ennen käyttöönottoa ja tarkastuksesta jää pöytäkirja.',
    formValue: 'keskus',
    image: 'keskus',
    imageAlt: 'Valkoinen ryhmäkeskus, jossa johdonsuojakatkaisijat ja siniset nollajohtimet.',
  },
  {
    id: 'viat',
    short: 'Viat ja korjaukset',
    title: 'Vianetsintä ja sähkölaitteiden korjaus',
    lead: 'Kun sulake palaa toistuvasti, vikavirtasuoja laukeaa tai pistorasia lämpenee, syy kannattaa etsiä mittaamalla eikä arvaamalla. Viallinen asennus korjataan turvalliseksi.',
    tasks: [
      'Vianetsintä mittaamalla',
      'Rikkoutuneiden pistorasioiden, kytkinten ja valaisinten korjaus',
      'Laukeavan vikavirtasuojan tai palavan sulakkeen syyn selvitys',
      'Sähkölaitteiden korjaukset (enintään 1000 V)',
    ],
    note: 'Tukesin ohjeen mukaan sähkölaitteita saavat korjata Tukesin rekisteröimät sähköalan asennus- ja huoltoliikkeet.',
    formValue: 'vika',
    image: 'mittaus',
    imageAlt: 'Sähköasentaja mittaa sähkökeskuksen liitoksia jännitteenkoettimella.',
  },
  {
    id: 'kiinteistot',
    short: 'Kiinteistöt ja yritykset',
    title: 'Kiinteistöjen, tilojen ja yritysten sähkötyöt',
    lead: 'Taloyhtiöiden, maatilojen, yritysten ja vapaa-ajan kiinteistöjen sähköasennukset ja korjaukset. Kiinteistöpuolella yritys toimii myös aputoiminimellä Idän Kiinteistöpalvelu.',
    tasks: [
      'Yleisten tilojen ja piha-alueiden valaistus',
      'Lämmitystolpat, ulkopistorasiat ja autokatokset',
      'Maatilojen ja tuotantotilojen sähköasennukset',
      'Liike- ja toimitilojen sähköasennukset ja korjaukset',
    ],
    note: 'Laskutus yritykselle tai taloyhtiölle onnistuu Y-tunnuksella 2887852-8 – yritys on arvonlisäverovelvollinen.',
    formValue: 'kiinteisto',
    image: 'din-kisko',
    imageAlt: 'Sähkökeskuksen DIN-kiskolle kytketyt katkaisijat ja värikoodatut johtimet.',
  },
]
