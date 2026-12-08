import { ChevronDown } from 'lucide-react'
import { ClosingCta, DeductionNote } from '../components/sections'
import { PageHeader } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { faqGroups } from '../data/faq'

export function Faq() {
  return (
    <>
      <PageHeader eyebrow="Usein kysyttyä" title="Kysymyksiä sähkötöistä">
        Mitä saa tehdä itse, miten urakoitsijan oikeudet tarkistetaan ja mitä kotitalousvähennyksestä kannattaa tietää. Vastaukset perustuvat Tukesin ja Verohallinnon ohjeisiin.
      </PageHeader>

      <section className="py-14 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
          <nav aria-label="Aiheet" className="lg:sticky lg:top-[calc(var(--header-offset)+1.5rem)] lg:self-start">
            <p className="font-display text-sm font-bold tracking-[0.14em] text-slate uppercase">Aiheet</p>
            <ul className="mt-3 flex flex-wrap gap-2 lg:grid">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <SectionLink to={`/usein-kysyttya#${g.id}`} className="block rounded-full bg-snow px-4 py-2 font-display font-semibold ring-1 ring-line hover:bg-frost">
                    {g.title}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-14">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-otsikko`} className="scroll-mt-[calc(var(--header-offset)+1rem)]">
                <h2 id={`${g.id}-otsikko`} className="text-[clamp(1.6rem,3.4vw,2.3rem)]">
                  {g.title}
                </h2>
                <div className="mt-6 grid gap-3">
                  {g.items.map((item) => (
                    <details key={item.id} className="group rounded-2xl bg-snow ring-1 ring-line open:ring-2 open:ring-night-4" data-faq={item.id}>
                      <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-4 font-display text-lg font-bold marker:content-none md:text-xl [&::-webkit-details-marker]:hidden">
                        {item.question}
                        <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-volt-deep transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="grid gap-3 px-5 pb-5 text-slate">
                        {item.answer.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                        {item.source && (
                          <p className="text-sm">
                            Lähde:{' '}
                            <ExternalLink href={item.source.href} className="link font-semibold text-ink">
                              {item.source.label}
                            </ExternalLink>
                          </p>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
            <DeductionNote />
          </div>
        </div>
      </section>

      <ClosingCta title="Eikö vastausta löytynyt? Kysy suoraan." text="Soita tai kirjoita, niin selvitetään, mitä kohteessasi pitää tehdä ja kenelle työ kuuluu." />
    </>
  )
}
