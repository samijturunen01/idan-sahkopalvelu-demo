import { ExternalLink as ExternalIcon } from 'lucide-react'
import { ClosingCta, RegisterCard } from '../components/sections'
import { PageHeader, Photo, SectionIntro } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { site } from '../core/runtime'
import { company } from '../data/company'
import { TUKES_REGISTER } from '../data/faq'

export function Company() {
  const facts: Array<[string, string]> = [
    ['Virallinen nimi', site.business.legalName],
    ['Aputoiminimi', company.auxiliaryName],
    ['Y-tunnus', site.business.businessId],
    ['Yhtiömuoto', 'Osakeyhtiö, kaupparekisterissä 9.2.2018'],
    ['Toimiala', company.industry],
    ['Kotipaikka', `${company.homeVillage}, ${company.municipality}`],
    ['Arvonlisävero', 'Arvonlisäverovelvollinen'],
  ]

  return (
    <>
      <PageHeader eyebrow="Yritys" title="Sähköurakoitsija Tuupovaarasta">
        Idän Sähköpalvelu Oy on vuonna {company.founded} perustettu joensuulainen sähköalan yritys. Kotipaikka on Tuupovaara, ja sähköurakoitsijan vastuuhenkilönä toimii{' '}
        {company.tukes.person}.
      </PageHeader>

      <section aria-labelledby="rekisteri-otsikko" className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-14">
          <div>
            <SectionIntro eyebrow="Oikeudet" id="rekisteri-otsikko" title="Rekisteröity Tukesiin – tarkistettavissa kenen tahansa toimesta.">
              Tukes neuvoo käyttämään sähkötöissä rekisteröityä sähköurakoitsijaa, jolla on työhön riittävät oikeudet. Idän Sähköpalvelulla on toimintaoikeus A:
              sähköasennustyöt ja sähkölaitekorjaukset enintään 1000&nbsp;voltin jännitteellä.
            </SectionIntro>
            <p className="mt-6 text-lg text-slate">
              Rekisteritiedoista näkyvät yrityksen vastuuhenkilö ja toimintaoikeus – ne kertovat, millaisia sähkötöitä yritys saa tehdä. Asennukset tarkastetaan ennen
              käyttöönottoa, ja tarkastuksesta jää pöytäkirja; hyvin pienistä töistä sitä ei Tukesin mukaan vaadita.
            </p>
          </div>
          <RegisterCard />
        </div>
      </section>

      <section aria-labelledby="tiedot-otsikko" className="bg-frost py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <SectionIntro eyebrow="Yritystiedot" id="tiedot-otsikko" title="Kaksi nimeä, yksi yritys.">
              Sähkötyöt tehdään nimellä Idän Sähköpalvelu Oy. Kiinteistöjen palveluissa yritys käyttää myös rekisteröityä aputoiminimeä Idän Kiinteistöpalvelu.
            </SectionIntro>
            <dl className="mt-8 divide-y divide-line rounded-3xl bg-snow px-6 ring-1 ring-line">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-sm font-semibold text-slate">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <ExternalLink href={company.ytjUrl} className="link inline-flex items-center gap-1.5 font-semibold">
                Yritystiedot YTJ:ssä <ExternalIcon aria-hidden="true" className="h-4 w-4" />
              </ExternalLink>
              <ExternalLink href={TUKES_REGISTER} className="link inline-flex items-center gap-1.5 font-semibold">
                Tukesin toiminnanharjoittajarekisteri <ExternalIcon aria-hidden="true" className="h-4 w-4" />
              </ExternalLink>
            </p>
          </div>
          <Photo
            name="pihtimittari"
            alt="Pihtivirtamittari, johdinsakset ja värikkäitä sähköjohtoja työpöydällä."
            sizes="(min-width: 1240px) 556px, (min-width: 1024px) 44vw, calc(100vw - 2.5rem)"
            aspect="aspect-[4/3]"
          />
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
