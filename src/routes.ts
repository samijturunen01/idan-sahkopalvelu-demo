/**
 * PROJECT ROUTE REGISTRY – Idän Sähköpalvelu Oy (Apollo). Pure data: also read by Playwright and
 * the Node build scripts (see src/core/routing/routes.ts).
 */
import { site } from '../site.config'
import { defineRoutes } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { faqForJsonLd } from './data/faq'
import { services } from './data/services'

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Sähköasennukset ja korjaukset Tuupovaarasta',
      description:
        'Tukesin rekisteröimä sähköurakoitsija Tuupovaarasta, Joensuusta: sähköasennukset, keskukset, saneeraukset ja viankorjaus. Soita 040 843 9271.',
      nav: { label: 'Etusivu', order: 0 },
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Sähköasennukset, keskukset ja viankorjaus',
      description:
        'Sähköasennukset, keskusten uusiminen, saneeraus, viankorjaus sekä kiinteistöjen sähkötyöt Tuupovaarasta. Tukesin A-oikeudet, enintään 1000 V.',
      nav: { label: 'Palvelut', order: 10 },
      sections: services.map((s) => ({ id: s.id, label: s.short })),
      jsonLd: ({ siteUrl }) =>
        services.map((s) =>
          serviceJsonLd({ name: s.title, description: s.lead, url: `${siteUrl}palvelut#${s.id}`, siteUrl, areaServed: site.business.areaServed }),
        ),
    },
    {
      id: 'faq',
      path: '/usein-kysyttya',
      title: 'Usein kysyttyä sähkötöistä',
      description:
        'Mitä sähkötöitä saa tehdä itse, miten urakoitsijan oikeudet tarkistetaan ja miten kotitalousvähennys toimii – Tukesin ja Verohallinnon ohjeiden pohjalta.',
      nav: { label: 'Usein kysyttyä', order: 20 },
      jsonLd: () => [faqJsonLd(faqForJsonLd())],
    },
    {
      id: 'company',
      path: '/yritys',
      title: 'Yritys – Tukesin rekisteröimä sähköurakoitsija',
      description:
        'Idän Sähköpalvelu Oy (Y-tunnus 2887852-8) on vuonna 2018 perustettu joensuulainen sähköurakoitsija, jonka kotipaikka on Tuupovaara. Vastuuhenkilö Sami Tuupanen.',
      nav: { label: 'Yritys', order: 30 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja tarjouspyyntö',
      description:
        'Kuvaile sähkötyö lomakkeella tai soita 040 843 9271. Idän Sähköpalvelu Oy, Tuupovaara, Joensuu – Y-tunnus 2887852-8.',
      nav: { label: 'Yhteystiedot', order: 40 },
      sections: [{ id: 'lomake', label: 'Tarjouspyyntö' }],
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description:
        'Miten Idän Sähköpalvelu Oy:n verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat, säilytysaika ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelut tai soita 040 843 9271.',
    },
  ],
  site,
)
