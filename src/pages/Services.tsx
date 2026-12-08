import { Link } from 'react-router'
import { Info } from 'lucide-react'
import { ClosingCta, HeaderPhone, OrderSteps } from '../components/sections'
import { PageHeader, Photo, QuoteLink, SectionIntro } from '../components/ui'
import { SectionLink } from '../core/routing/links'
import { services } from '../data/services'

export function Services() {
  return (
    <>
      <PageHeader eyebrow="Palvelut" title="Sähköasennukset, keskukset ja viankorjaus" aside={<HeaderPhone />}>
        Kaikki tavalliset sähkötyöt enintään 1000&nbsp;voltin jännitteellä – Tukesin A-toimintaoikeuden mukaisesti. Valitse osa-alue tai pyydä tarjous suoraan.
      </PageHeader>

      <nav aria-label="Palvelut tällä sivulla" className="border-b border-line bg-snow">
        <ul className="wrap flex gap-2 overflow-x-auto py-3">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <SectionLink to={`/palvelut#${s.id}`} className="block rounded-full px-4 py-2 font-display font-semibold text-slate hover:bg-frost hover:text-ink">
                {s.short}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-otsikko`} className={`scroll-mt-[var(--header-offset)] py-14 md:py-20 ${i % 2 ? 'bg-frost' : ''}`}>
          <div className={`wrap grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14 ${i % 2 ? 'lg:[&>figure]:order-2' : ''}`}>
            <Photo name={s.image} alt={s.imageAlt} sizes="(min-width: 1240px) 556px, (min-width: 1024px) 44vw, calc(100vw - 2.5rem)" aspect="aspect-[4/3]" />
            <div>
              <p className="font-display text-sm font-bold tracking-[0.16em] text-volt-deep">0{i + 1} / 0{services.length}</p>
              <h2 id={`${s.id}-otsikko`} className="mt-3 text-[clamp(1.75rem,3.8vw,2.7rem)]">
                {s.title}
              </h2>
              <p className="mt-4 text-lg text-slate">{s.lead}</p>
              <h3 className="mt-7 font-display text-lg">Tyypillisiä töitä</h3>
              <ul className="wirelist mt-3">
                {s.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-6 flex gap-3 rounded-2xl bg-snow p-4 text-[0.98rem] text-slate ring-1 ring-line">
                <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-volt-deep" />
                <span>{s.note}</span>
              </p>
              <div className="mt-7">
                <QuoteLink location={`services_${s.id}`} service={s.formValue}>
                  Pyydä tarjous: {s.short.toLowerCase()}
                </QuoteLink>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="tilaus-otsikko" className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-14">
          <SectionIntro eyebrow="Tilaaminen" id="tilaus-otsikko" title="Näin sähkötyö etenee.">
            Askeleet noudattavat Tukesin muistilistaa sähkötöiden tilaajalle. Kysyttävää omatoimisista töistä?{' '}
            <Link to="/usein-kysyttya" className="link font-semibold text-ink">
              Katso usein kysytyt kysymykset
            </Link>
            .
          </SectionIntro>
          <OrderSteps />
        </div>
      </section>

      <ClosingCta title="Kerro työstä – saat arvion." />
    </>
  )
}
