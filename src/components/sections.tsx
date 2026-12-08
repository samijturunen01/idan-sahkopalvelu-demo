import { ExternalLink as ExternalIcon, Phone } from 'lucide-react'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { company } from '../data/company'
import { TUKES_HOME, TUKES_REGISTER, VERO_KOTITALOUS } from '../data/faq'
import { HeroPanorama } from './HeroPanorama'
import { CallButton, Eyebrow, phone, QuoteLink } from './ui'

/**
 * The company's row in the Tukes register, presented as a record card – the strongest verified
 * trust signal (checked 8.12.2026, docs/CONTENT_SOURCES.md).
 */
export function RegisterCard({ className = '' }: { className?: string }) {
  const rows: Array<[string, string]> = [
    ['Toiminnanharjoittaja', `${site.business.legalName} (${site.business.businessId})`],
    ['Vastuuhenkilö', company.tukes.person],
    ['Toimintaoikeus', `${company.tukes.right} – ${company.tukes.rightText}`],
    ['Kunta', company.tukes.municipality],
    ['Voimassa', company.tukes.validity],
  ]
  return (
    <figure className={`relative rounded-3xl bg-snow p-6 text-ink shadow-[0_1px_0_var(--color-line),0_24px_60px_-28px_rgb(20_26_56/0.45)] md:p-8 ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-display text-xs font-bold tracking-[0.16em] text-slate uppercase">Tukesin rekisteri</p>
          <p className="mt-2 font-display text-xl font-extrabold md:text-2xl">Rekisteröity sähköurakoitsija</p>
        </div>
        <span aria-hidden="true" className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-volt font-display text-xl font-black text-night">
          A
        </span>
      </div>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-sm font-semibold text-slate">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate">
        <span>Tarkistettu rekisteristä {company.checked}</span>
        <ExternalLink href={TUKES_REGISTER} className="link inline-flex items-center gap-1.5 font-semibold text-ink">
          Tarkista itse Tukesin rekisteristä
          <ExternalIcon aria-hidden="true" className="h-4 w-4" />
        </ExternalLink>
      </figcaption>
    </figure>
  )
}

/** Tukes's buyer checklist as four steps (not a company-specific promise). */
export function OrderSteps({ dark = false }: { dark?: boolean }) {
  const steps = [
    { t: 'Kerro, mitä pitää tehdä', d: 'Soita tai kuvaile työ lomakkeella: kohde, sijainti ja mitä haluat sähköistää tai korjata.' },
    { t: 'Sovitaan työ kirjallisesti', d: 'Tukes suosittelee kirjallista sopimusta – silloin on selvää, mitä tehdään ja mitä se maksaa.' },
    { t: 'Asennukset tarkastetaan', d: 'Sähköurakoitsija tarkastaa asennukset ennen kuin ne otetaan käyttöön.' },
    { t: 'Saat pöytäkirjan tarkastuksesta', d: 'Pöytäkirja kertoo, että työ on tehty ja testattu säädösten mukaan. Hyvin pienistä töistä sitä ei vaadita.' },
  ]
  return (
    <ol className="grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2">
      {steps.map((s, i) => (
        <li key={s.t} className={`relative p-6 md:p-7 ${dark ? 'bg-night-2 text-snow' : 'bg-snow'}`} data-reveal="rise">
          <span className={`font-display text-sm font-bold tracking-[0.16em] ${dark ? 'text-volt' : 'text-volt-deep'}`}>0{i + 1}</span>
          <h3 className="mt-2 text-xl md:text-[1.35rem]">{s.t}</h3>
          <p className={`mt-2 ${dark ? 'text-cloud' : 'text-slate'}`}>{s.d}</p>
        </li>
      ))}
    </ol>
  )
}

export function DeductionNote({ className = '' }: { className?: string }) {
  return (
    <aside className={`relative overflow-hidden rounded-3xl bg-snow p-6 ring-1 ring-line before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:bg-volt md:p-8 ${className}`}>
      <Eyebrow className="on-light">Kotitalousvähennys</Eyebrow>
      <p className="mt-3 font-display text-2xl font-extrabold md:text-[1.7rem]">Työn osuudesta voi saada kotitalousvähennystä – myös mökillä.</p>
      <p className="mt-3 text-slate">
        Verohallinnon mukaan vuosina 2026 ja 2027 vähennyksen enimmäismäärä on 2&nbsp;100&nbsp;euroa ja omavastuu 150&nbsp;euroa henkilöltä. Vähennys koskee kodissa tai vapaa-ajan asunnolla tehtyä työtä.
      </p>
      <p className="mt-4 text-sm text-slate">
        Lähde:{' '}
        <ExternalLink href={VERO_KOTITALOUS} className="link font-semibold text-ink">
          Verohallinto – Kotitalousvähennys
        </ExternalLink>
        {' · '}
        <ExternalLink href={TUKES_HOME} className="link font-semibold text-ink">
          Tukes – Kodin sähköturvallisuus
        </ExternalLink>
      </p>
    </aside>
  )
}

/** Closing call to action with the same line of poles as the hero. */
export function ClosingCta({ title = 'Mikä sähkötyö sinulla on mielessä?', text }: { title?: string; text?: string }) {
  return (
    <section aria-labelledby="loppu-otsikko" className="on-night relative overflow-hidden bg-night text-snow">
      <div className="wrap relative z-10 grid gap-8 pt-16 pb-6 md:pt-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <Eyebrow>Pyydä tarjous</Eyebrow>
          <h2 id="loppu-otsikko" className="mt-5 text-[clamp(2rem,5vw,3.6rem)]">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-cloud">
            {text ??
              'Kerro kohde, sijainti ja mitä pitää tehdä. Mitä tarkemmin kuvaat työn, sitä helpompi siitä on antaa arvio. Kiireellisessä asiassa soita suoraan.'}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
          <QuoteLink location="closing">Kuvaile työ ja pyydä tarjous</QuoteLink>
          <CallButton location="closing" />
        </div>
      </div>
      <HeroPanorama className="relative block h-[clamp(110px,16vw,210px)] w-full" still />
    </section>
  )
}

/** Compact phone line for page headers. */
export function HeaderPhone() {
  return (
    <PhoneLink phone={phone} location="page_header" className="inline-flex items-center gap-2 font-display text-lg font-bold text-snow hover:text-volt">
      <Phone aria-hidden="true" className="h-5 w-5 text-volt" />
      {phone}
    </PhoneLink>
  )
}
