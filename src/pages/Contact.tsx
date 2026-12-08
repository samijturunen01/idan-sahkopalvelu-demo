import { Link } from 'react-router'
import { Mail, MapPin, Phone, Receipt } from 'lucide-react'
import { RegisterCard } from '../components/sections'
import { Eyebrow, PageHeader } from '../components/ui'
import { WorkForm } from '../components/WorkForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { company } from '../data/company'

export function Contact() {
  const { phone, email, businessId, legalName } = site.business
  return (
    <>
      <PageHeader eyebrow="Yhteystiedot" title="Kerro sähkötyöstä">
        Kuvaile työ lomakkeella tai soita <span className="whitespace-nowrap">{phone}</span>. Mitä tarkemmin kerrot kohteesta, sitä helpompi työstä on antaa arvio.
      </PageHeader>

      {/* The form is the first content after the page heading (Master Prompt §7). */}
      <section id="lomake" aria-labelledby="lomake-otsikko" className="scroll-mt-[var(--header-offset)] py-14 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
          <div className="rounded-3xl bg-snow p-5 ring-1 ring-line sm:p-8 md:p-10">
            <Eyebrow className="on-light">Tarjouspyyntö</Eyebrow>
            <h2 id="lomake-otsikko" className="mt-4 text-[clamp(1.7rem,3.4vw,2.4rem)]">
              Kuvaile työ – saat arvion
            </h2>
            <div className="mt-7">
              <WorkForm />
            </div>
          </div>

          <aside aria-label="Muut yhteystavat" className="grid content-start gap-4">
            <PhoneLink phone={phone} location="contact_card" className="group flex items-center gap-4 rounded-3xl bg-night p-6 text-snow transition-colors hover:bg-night-2">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-volt text-night">
                <Phone aria-hidden="true" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-haze">Soita</span>
                <span className="block font-display text-2xl font-extrabold whitespace-nowrap">{phone}</span>
              </span>
            </PhoneLink>
            <EmailLink email={email} location="contact_card" className="group flex items-center gap-4 rounded-3xl bg-snow p-6 ring-1 ring-line transition-colors hover:bg-frost">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-frost text-ink group-hover:bg-snow">
                <Mail aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-slate">Sähköposti</span>
                <span className="block font-display text-lg font-bold break-all">{email}</span>
              </span>
            </EmailLink>
            <div className="flex items-start gap-4 rounded-3xl bg-snow p-6 ring-1 ring-line">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-frost">
                <MapPin aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg">Kotipaikka {company.homeVillage}</h3>
                <p className="mt-1 text-slate">
                  Työt tehdään asiakkaan kohteessa. Kerro sijainti lomakkeella tai puhelimessa, niin kuulet, sopiiko työ aikatauluun ja ajomatkaan.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl bg-snow p-6 ring-1 ring-line">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-frost">
                <Receipt aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg">Laskutustiedot</h3>
                <p className="mt-1 text-slate">
                  {legalName}
                  <br />
                  Y-tunnus {businessId}
                  <br />
                  {company.homeVillage}, {company.municipality}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="luotettava-otsikko" className="bg-frost py-14 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
          <div>
            <Eyebrow>Ennen tilausta</Eyebrow>
            <h2 id="luotettava-otsikko" className="mt-4 text-[clamp(1.7rem,3.6vw,2.6rem)]">
              Tarkista tekijän oikeudet – se kestää minuutin.
            </h2>
            <p className="mt-4 text-lg text-slate">
              Tukes neuvoo käyttämään vain rekisteröityä sähköurakoitsijaa. Lisää ohjeita tilaajalle löydät{' '}
              <Link to="/usein-kysyttya" className="link font-semibold text-ink">
                usein kysytyistä kysymyksistä
              </Link>
              .
            </p>
          </div>
          <RegisterCard />
        </div>
      </section>
    </>
  )
}
