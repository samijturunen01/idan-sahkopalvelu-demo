import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { Wordmark } from '../components/Brand'
import { FORM_PATH, phone } from '../components/ui'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { company, photoCredits } from '../data/company'
import { TUKES_REGISTER } from '../data/faq'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block rounded-full px-3.5 py-2 font-display text-[0.98rem] font-semibold transition-colors ${
    isActive ? 'bg-night text-snow' : 'text-slate hover:bg-frost hover:text-ink'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between gap-3 border-b border-night-3 py-4 font-display text-2xl font-bold ${isActive ? 'text-volt' : 'text-snow'}`

/** Adds .is-in to [data-reveal] elements when they enter the viewport (decoration only). */
function useReveal(pathname: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useReveal(pathname)

  return (
    <div className="flex min-h-screen flex-col bg-paper pb-[4.5rem] text-ink md:pb-0">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <HomeLink className="-ml-1 rounded-lg px-1 py-1" aria-label="Idän Sähköpalvelu – etusivulle">
            <Wordmark />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <PhoneLink
              phone={phone}
              location="header"
              className="hidden items-center gap-2 rounded-full px-3 py-2 font-display font-bold whitespace-nowrap text-ink hover:bg-frost xl:flex"
            >
              <Phone aria-hidden="true" className="h-4 w-4 text-volt-deep" strokeWidth={2.4} />
              {phone}
            </PhoneLink>
            <Link to={FORM_PATH} className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex" onClick={ctaClick('header', 'pyyda_tarjous')}>
              Pyydä tarjous
            </Link>
            <button
              {...menu.buttonProps}
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3.5 font-display font-bold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
              <span className="max-[379px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>
        <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="on-night max-h-[calc(100svh-72px)] overflow-y-auto bg-night lg:hidden">
          <ul className="wrap pt-2 pb-6">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={mobileLink} />
              </li>
            ))}
          </ul>
          <div className="wrap grid gap-3 pb-8">
            <PhoneLink phone={phone} location="mobile_menu" className="btn btn-primary w-full">
              <Phone aria-hidden="true" className="h-5 w-5" /> Soita {phone}
            </PhoneLink>
            <EmailLink email={site.business.email} location="mobile_menu" className="btn btn-ghost w-full">
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0" /> Lähetä sähköpostia
            </EmailLink>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <Footer />

      {/* Phone-sized sticky contact bar: call + request; the page has matching bottom padding. */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-night-3 bg-night p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
        <PhoneLink phone={phone} location="call_bar" className="btn !min-h-12 !px-3 bg-night-2 text-snow">
          <Phone aria-hidden="true" className="h-5 w-5 text-volt" /> Soita
        </PhoneLink>
        <Link to={FORM_PATH} className="btn btn-primary !min-h-12 !px-3 whitespace-nowrap" onClick={ctaClick('call_bar', 'pyyda_tarjous')}>
          Pyydä tarjous
        </Link>
      </div>
    </div>
  )
}

function Footer() {
  const nav = useMainNav()
  return (
    <footer className="on-night bg-night text-haze">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr] md:py-16">
        <div>
          <Wordmark light size="lg" />
          <p className="mt-5 max-w-sm">
            Sähköasennukset ja korjaukset Tuupovaarasta. Tukesin rekisteröimä sähköurakoitsija, toimintaoikeus A.
          </p>
          <p className="mt-6">
            <PhoneLink phone={phone} location="footer" className="btn btn-primary">
              <Phone aria-hidden="true" className="h-5 w-5" /> {phone}
            </PhoneLink>
          </p>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-snow uppercase">Sivut</h2>
          <ul className="mt-4 grid gap-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link !no-underline hover:!underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-snow uppercase">Yhteystiedot</h2>
          <address className="mt-4 grid gap-2 not-italic">
            <span className="text-snow">{site.business.legalName}</span>
            <PhoneLink phone={phone} location="footer_contact" className="link w-fit" />
            <EmailLink email={site.business.email} location="footer" className="link w-fit break-all" />
            <span>
              {company.homeVillage}, {company.municipality}
            </span>
            <span>Y-tunnus {site.business.businessId}</span>
            <ExternalLink href={TUKES_REGISTER} className="link w-fit">
              Tukesin rekisteri
            </ExternalLink>
          </address>
        </div>
      </div>
      <div className="border-t border-night-3">
        <div className="wrap flex flex-col gap-3 py-6 text-sm md:flex-row md:items-start md:justify-between">
          <p className="shrink-0">
            © {new Date().getFullYear()} {site.business.legalName} · <PrivacyLink className="link" />
          </p>
          <p className="max-w-2xl md:text-right">
            <DemoNotice>
              – ehdotus Idän Sähköpalvelu Oy:n verkkosivuiksi, ei yrityksen virallinen sivusto. Tunnus on luonnos ja valokuvat ovat Unsplash-kuvituskuvia (
              {photoCredits.join(', ')}).
            </DemoNotice>
          </p>
        </div>
      </div>
    </footer>
  )
}
