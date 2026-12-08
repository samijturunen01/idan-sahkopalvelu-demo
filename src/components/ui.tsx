import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Phone } from 'lucide-react'
import { ctaClick, PhoneLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'

export const FORM_PATH = '/yhteystiedot#lomake'
export const phone = site.business.phone

/** Primary CTA: the work request form on the contact page (optional ?palvelu= preselection). */
export function QuoteLink({
  location,
  service,
  children = 'Pyydä tarjous',
  className = '',
  variant = 'primary',
}: {
  location: string
  service?: string
  children?: ReactNode
  className?: string
  variant?: 'primary' | 'dark'
}) {
  const to = service ? `/yhteystiedot?palvelu=${service}#lomake` : FORM_PATH
  return (
    <Link to={to} className={`btn btn-${variant} ${className}`} onClick={ctaClick(location, 'pyyda_tarjous')}>
      {children}
      <ArrowRight aria-hidden="true" className="arrow h-5 w-5" strokeWidth={2.4} />
    </Link>
  )
}

export function CallButton({ location, className = '', label = 'Soita' }: { location: string; className?: string; label?: string }) {
  return (
    <PhoneLink phone={phone} location={location} className={`btn btn-ghost ${className}`}>
      <Phone aria-hidden="true" className="h-5 w-5 shrink-0" strokeWidth={2.2} />
      <span>
        {label} <span className="whitespace-nowrap">{phone}</span>
      </span>
    </PhoneLink>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>
}

/** Licensed stock photo, always tagged as an illustration ("Kuvituskuva"). */
export function Photo({
  name,
  alt,
  sizes,
  aspect = 'aspect-[4/3]',
  priority,
  className = '',
  imgClassName = '',
  reveal = true,
}: {
  name: string
  alt: string
  sizes: string
  aspect?: string
  priority?: boolean
  className?: string
  imgClassName?: string
  reveal?: boolean
}) {
  return (
    <figure className={`frame ${aspect} ${className}`} data-reveal={reveal ? 'wipe' : undefined}>
      <ResponsiveImage name={name as ImageName} alt={alt} sizes={sizes} priority={priority} fill imgClassName={`h-full w-full object-cover ${imgClassName}`} />
      <figcaption className="photo-tag" aria-hidden="true">
        Kuvituskuva
      </figcaption>
    </figure>
  )
}

export function SectionIntro({
  eyebrow,
  title,
  children,
  id,
  className = '',
  dark = false,
}: {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  id?: string
  className?: string
  dark?: boolean
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="mt-4 text-[clamp(1.8rem,4.2vw,3rem)]">
        {title}
      </h2>
      {children && <div className={`mt-4 text-lg ${dark ? 'text-cloud' : 'text-slate'}`}>{children}</div>}
    </div>
  )
}

/** Sagging wire between two poles – section divider (draws itself in on scroll). */
export function WireRule({ className = '' }: { className?: string }) {
  return (
    <svg className={`wire-rule ${className}`} viewBox="0 0 1200 28" preserveAspectRatio="none" aria-hidden="true" data-reveal="wire">
      <path d="M6 6Q600 30 1194 6" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" pathLength={1} />
    </svg>
  )
}

/** Sub-page header on night indigo: eyebrow, H1, lead and the line of poles along the bottom. */
export function PageHeader({ eyebrow, title, children, aside }: { eyebrow: string; title: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="on-night relative overflow-hidden bg-night text-snow">
      <div className="wrap relative z-10 grid gap-8 pt-12 pb-20 md:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[clamp(2rem,6.2vw,4.4rem)]">{title}</h1>
          {children && <div className="mt-5 max-w-2xl text-lg text-cloud md:text-xl">{children}</div>}
        </div>
        {aside}
      </div>
      <PoleLine />
    </section>
  )
}

/** Decorative row of poles and wires along the bottom edge of a night section. */
export function PoleLine({ className = '' }: { className?: string }) {
  const poles = [40, 300, 560, 820, 1080, 1340]
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full md:h-20 ${className}`}
      viewBox="0 0 1400 80"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
    >
      <path d="M0 79H1400" stroke="var(--color-night-3)" strokeWidth="2" />
      {poles.slice(0, -1).map((x, i) => (
        <g key={x} stroke="var(--color-night-4)" strokeWidth="1.4">
          <path d={`M${x - 14} 22Q${(x + poles[i + 1]) / 2 - 14} 44 ${poles[i + 1] - 14} 22`} />
          <path d={`M${x + 14} 22Q${(x + poles[i + 1]) / 2 + 14} 44 ${poles[i + 1] + 14} 22`} />
        </g>
      ))}
      {poles.map((x) => (
        <g key={`p-${x}`}>
          <path d={`M${x} 79V16M${x - 20} 22H${x + 20}`} stroke="var(--color-night-3)" strokeWidth="4" strokeLinecap="round" />
          <circle cx={x - 14} cy={19} r="3.6" fill="var(--color-volt)" />
          <circle cx={x + 14} cy={19} r="3.6" fill="var(--color-volt)" />
        </g>
      ))}
    </svg>
  )
}
