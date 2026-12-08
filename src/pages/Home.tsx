import { Link } from 'react-router'
import { BadgeCheck, Building2, MapPin } from 'lucide-react'
import { DiySelector } from '../components/DiySelector'
import { HeroPanorama } from '../components/HeroPanorama'
import { ClosingCta, DeductionNote, OrderSteps, RegisterCard } from '../components/sections'
import { ServiceSelector } from '../components/ServiceSelector'
import { CallButton, Eyebrow, Photo, QuoteLink, SectionIntro, WireRule } from '../components/ui'
import { site } from '../core/runtime'
import { company } from '../data/company'

export function Home() {
  return (
    <>
      {/* Hero – typography-led, the vaara panorama with the power line as the signature moment. */}
      <section aria-labelledby="hero-otsikko" className="on-night relative overflow-hidden bg-night text-snow">
        <div className="wrap relative z-10 pt-10 pb-6 md:pt-14 lg:pt-16">
          <Eyebrow>Sähköurakoitsija · Tuupovaara, Joensuu</Eyebrow>
          <h1 id="hero-otsikko" className="mt-5 max-w-[17ch] text-[clamp(2.3rem,min(6.4vw,9.6svh),5.4rem)] leading-[1]">
            Sähkötyöt turvallisesti, <span className="text-volt">idästä</span> käsin.
          </h1>
          <div className="mt-6 grid gap-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <p className="max-w-2xl text-lg text-cloud md:text-xl">
              Idän Sähköpalvelu tekee sähköasennukset, keskusten uusimiset ja viankorjaukset koteihin, mökeille ja kiinteistöihin. Olemme Tukesin rekisteröimä
              sähköurakoitsija – työt tehdään ja tarkastetaan säädösten mukaan.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <QuoteLink location="hero">Pyydä tarjous</QuoteLink>
              <CallButton location="hero" />
            </div>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-cloud" aria-label="Yrityksen tiedot">
            <li className="flex items-center gap-2">
              <BadgeCheck aria-hidden="true" className="h-4.5 w-4.5 text-volt" /> Tukesin rekisterissä, toimintaoikeus A
            </li>
            <li className="flex items-center gap-2">
              <Building2 aria-hidden="true" className="h-4.5 w-4.5 text-volt" /> Osakeyhtiö vuodesta {company.founded}
            </li>
            <li className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-4.5 w-4.5 text-volt" /> Kotipaikka {company.homeVillage}
            </li>
          </ul>
        </div>
        <HeroPanorama className="relative block h-[clamp(120px,min(17vw,26svh),250px)] w-full" />
      </section>

      {/* Services */}
      <section aria-labelledby="palvelut-otsikko" className="py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <SectionIntro eyebrow="Palvelut" id="palvelut-otsikko" title="Mitä sähkötyötä tarvitset?">
              Neljä osa-aluetta, yksi tekijä. Valitse ja katso, mitä työhön tyypillisesti kuuluu – tarjouspyyntö avautuu valmiiksi oikealla aiheella.
            </SectionIntro>
            <Link to="/palvelut" className="link font-display font-bold">
              Kaikki palvelut
            </Link>
          </div>
          <div className="mt-10">
            <ServiceSelector />
          </div>
        </div>
      </section>

      {/* Register + buyer's checklist */}
      <section aria-labelledby="tarkista-otsikko" className="bg-frost py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div>
            <SectionIntro eyebrow="Tarkista tekijä" id="tarkista-otsikko" title="Tukes neuvoo: tilaa sähkötyö rekisteröidyltä urakoitsijalta.">
              Sähköurakoitsijan oikeudet voi tarkistaa kuka tahansa Tukesin julkisesta rekisteristä. Meidän tietomme näyttävät tältä.
            </SectionIntro>
            <RegisterCard className="mt-8" />
          </div>
          <div className="lg:pt-4">
            <h3 className="font-display text-2xl md:text-[1.75rem]">Näin tilaat sähkötyön oikein</h3>
            <p className="mt-2 text-slate">Tukesin muistilista sähkötöiden tilaajalle neljänä askeleena.</p>
            <div className="mt-6">
              <OrderSteps />
            </div>
          </div>
        </div>
      </section>

      {/* Can I do it myself? */}
      <section aria-labelledby="itse-otsikko" className="on-night bg-night-2 py-16 text-snow md:py-24">
        <div className="wrap">
          <SectionIntro dark eyebrow="Saanko tehdä itse?" id="itse-otsikko" title="Pistorasia, kiuas vai jatkojohto – kenelle työ kuuluu?">
            Valitse työ ja katso, mitä Tukes sanoo. Moni yllättyy, kuinka pieni osa sähkötöistä on sallittu tavalliselle sähkönkäyttäjälle.
          </SectionIntro>
          <div className="mt-10">
            <DiySelector />
          </div>
        </div>
      </section>

      {/* Where and for whom */}
      <section aria-labelledby="alue-otsikko" className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3 md:gap-4">
            <Photo
              name="talvitie-linja"
              alt="Luminen metsätie, jonka varrella kulkee sähkölinja puupylväineen."
              sizes="(min-width: 1240px) 360px, (min-width: 1024px) 29vw, calc((100vw - 3.25rem) * 0.55)"
              aspect="aspect-[4/5]"
            />
            <Photo
              name="mokki-ilta"
              alt="Lumen keskellä oleva mökki, jonka ikkunoista loistaa valo talvi-illassa."
              sizes="(min-width: 1240px) 290px, (min-width: 1024px) 23vw, calc((100vw - 3.25rem) * 0.45)"
              aspect="aspect-[4/5]"
              className="mt-10 md:mt-16"
            />
          </div>
          <div>
            <SectionIntro eyebrow="Kotipaikka Tuupovaara" id="alue-otsikko" title="Kotiin, mökille, tilalle ja taloyhtiöön.">
              Idän Sähköpalvelu on joensuulainen sähköurakoitsija, jonka kotipaikka on Tuupovaara. Kerro kohteen sijainti, niin kuulet saman tien, sopiiko työ aikatauluun ja
              ajomatkaan.
            </SectionIntro>
            <ul className="wirelist mt-7 text-lg">
              <li>Omakotitalot ja vapaa-ajan asunnot</li>
              <li>Maatilat ja tuotantotilat</li>
              <li>Taloyhtiöt, yritykset ja toimitilat</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteLink location="area" variant="dark">
                Kerro kohteesta
              </QuoteLink>
            </div>
          </div>
        </div>
        <div className="wrap mt-16 md:mt-24">
          <WireRule />
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
            <div>
              <h2 className="text-[clamp(1.7rem,3.6vw,2.6rem)]">Hinta sovitaan työn mukaan.</h2>
              <p className="mt-4 text-lg text-slate">
                Sähkötyön hinta riippuu laajuudesta, kohteesta ja tarvikkeista. Kerro mitä pitää tehdä, niin saat arvion juuri sinun työstäsi. Laskutus onnistuu myös
                yritykselle ja taloyhtiölle Y-tunnuksella {site.business.businessId}.
              </p>
            </div>
            <DeductionNote />
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
