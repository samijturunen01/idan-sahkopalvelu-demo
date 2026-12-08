/**
 * Questions and answers (Usein kysyttyä). Facts come from Tukes and Verohallinto, checked
 * 8.12.2026 (docs/CONTENT_SOURCES.md). Pure data: also used for FAQPage structured data.
 */
export interface FaqItem {
  id: string
  question: string
  /** Paragraphs of the answer. */
  answer: readonly string[]
  /** Optional source link shown under the answer. */
  source?: { label: string; href: string }
}

export interface FaqGroup {
  id: string
  title: string
  items: readonly FaqItem[]
}

export const TUKES_REGISTER = 'https://rekisterit.tukes.fi/toiminnanharjoittajat'
export const TUKES_DIY = 'https://tukes.fi/kodin-sahkoturvallisuus/mita-sahkotoita-saan-tehda-itse'
export const TUKES_HOME = 'https://tukes.fi/kodin-sahkoturvallisuus'
export const VERO_KOTITALOUS = 'https://www.vero.fi/henkiloasiakkaat/verokortti-ja-veroilmoitus/tulot-ja-vahennykset/kotitalousvahennys/'

export const faqGroups: readonly FaqGroup[] = [
  {
    id: 'ennen-tilausta',
    title: 'Ennen tilausta',
    items: [
      {
        id: 'itse',
        question: 'Saanko vaihtaa pistorasian tai valaisimen itse?',
        answer: [
          'Kiinteää pistorasiaa tai valokatkaisijaa et saa vaihtaa itse. Tukesin mukaan tavallinen sähkönkäyttäjä ei saa tehdä kiinteitä sähköasennuksia, kuten kiinteiden valaisimien, sähkökiukaiden tai liesien asennuksia.',
          'Itse saa tehdä vain säädöksissä erikseen luetellut pienet työt, esimerkiksi korjata yksivaiheisen jatkojohdon, vaihtaa laitteen rikkoutuneen liitäntäjohdon ja pistotulpan, liittää sisustusvalaisimen sokeripalaan tai irrottaa jännitteettömien pistorasioiden kannet maalauksen ajaksi. Näissäkin tekijän on tiedettävä, mitä tekee.',
        ],
        source: { label: 'Tukes: Mitä sähkötöitä saan tehdä itse', href: TUKES_DIY },
      },
      {
        id: 'oikeudet',
        question: 'Miten tarkistan, että sähköurakoitsijalla on oikeudet työhön?',
        answer: [
          'Tukes neuvoo käyttämään vain rekisteröityä sähköurakoitsijaa, jolla on työhön riittävät oikeudet. Rekisterin voi tarkistaa kuka tahansa Tukesin julkisesta toiminnanharjoittajarekisteristä hakemalla yrityksen nimellä tai Y-tunnuksella.',
          'Idän Sähköpalvelu Oy (2887852-8) löytyy rekisteristä: toimintaoikeus A, vastuuhenkilö Sami Tuupanen, voimassa toistaiseksi.',
        ],
        source: { label: 'Tukesin toiminnanharjoittajarekisteri', href: TUKES_REGISTER },
      },
      {
        id: 'poytakirja',
        question: 'Mikä on käyttöönottotarkastus ja tarkastuspöytäkirja?',
        answer: [
          'Sähköurakoitsija tarkastaa tekemänsä asennukset ennen kuin ne otetaan käyttöön. Tarkastuspöytäkirja on Tukesin mukaan urakoitsijan vakuutus siitä, että työt on tehty ja tarkastettu sähköturvallisuussäädösten mukaan: siinä ovat työkohteen tiedot sekä tarkastusten ja testausten tulokset.',
          'Hyvin pienistä töistä, kuten yhden pistorasian lisäyksestä, pöytäkirjaa ei vaadita. Isommista töistä pöytäkirja kannattaa säilyttää talon papereiden kanssa.',
        ],
        source: { label: 'Tukes: Kodin sähköturvallisuus', href: TUKES_HOME },
      },
      {
        id: 'sopimus',
        question: 'Kannattaako sähkötyöstä tehdä kirjallinen sopimus?',
        answer: [
          'Kyllä. Tukes suosittelee kirjallista sopimusta tilatusta työstä: silloin on selvää, mitä tehdään ja kuka vastaa mistäkin. Kerro jo yhteydenotossa, mitä haluat tehtävän, niin työn sisältö on helppo kirjata.',
        ],
        source: { label: 'Tukes: Kodin sähköturvallisuus', href: TUKES_HOME },
      },
    ],
  },
  {
    id: 'hinta',
    title: 'Hinta ja kotitalousvähennys',
    items: [
      {
        id: 'hinta',
        question: 'Paljonko sähkötyö maksaa?',
        answer: [
          'Hinta riippuu työn laajuudesta, kohteesta ja tarvikkeista, joten kiinteää hinnastoa ei ole julkaistu. Kerro lomakkeella tai puhelimessa, mitä pitää tehdä ja missä kohde on, niin saat arvion juuri sinun työstäsi.',
        ],
      },
      {
        id: 'kotitalousvahennys',
        question: 'Saako sähkötöistä kotitalousvähennystä?',
        answer: [
          'Kotitalousvähennystä voi Verohallinnon mukaan saada, kun ostaa kotiinsa esimerkiksi remonttitöitä – myös vapaa-ajan asunnolla tehdyistä töistä. Vähennys koskee työn osuutta laskusta.',
          'Vuosina 2026 ja 2027 vähennyksen enimmäismäärä on 2 100 euroa ja omavastuu 150 euroa henkilöltä. Pyydä laskulle työn osuus eriteltynä.',
        ],
        source: { label: 'Verohallinto: Kotitalousvähennys', href: VERO_KOTITALOUS },
      },
    ],
  },
  {
    id: 'yritys',
    title: 'Idän Sähköpalvelusta',
    items: [
      {
        id: 'alue',
        question: 'Millä alueella toimitte?',
        answer: [
          'Yrityksen kotipaikka on Tuupovaara Joensuussa. Kerro kohteen sijainti yhteydenotossa, niin kuulet saman tien, sopiiko työ aikatauluun ja ajomatkaan.',
        ],
      },
      {
        id: 'a-oikeudet',
        question: 'Mitä A-toimintaoikeus tarkoittaa?',
        answer: [
          'Tukesin selitteen mukaan A-oikeus kattaa sähköasennustyöt ja sähkölaitekorjaukset enintään 1000 voltin jännitteellä. Siihen kuuluvat tavalliset kotien, mökkien, maatilojen ja toimitilojen sähkötyöt.',
        ],
        source: { label: 'Tukes: Toimintaoikeuksien selitteet', href: 'https://tukes.fi/asiointi/rekisterit-ja-patevyydet/toimintaoikeuksien-selitteet' },
      },
      {
        id: 'yhteydenotto',
        question: 'Miten tilaan työn?',
        answer: [
          'Soita numeroon 040 843 9271 tai kuvaile työ yhteystietosivun lomakkeella. Kerro kohde, sijainti ja mitä pitää tehdä – valokuva nykyisestä keskuksesta tai asennuspaikasta auttaa arviossa, jos sovitte sen lähettämisestä.',
        ],
      },
    ],
  },
]

/** Plain-text questions and answers for FAQPage structured data. */
export function faqForJsonLd() {
  return faqGroups.flatMap((g) => g.items.map((i) => ({ question: i.question, answer: i.answer.join(' ') })))
}
