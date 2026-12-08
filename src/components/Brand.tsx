import { asset } from '../core/runtime'

/**
 * Concept wordmark (the company has no logo – requires customer approval): the Ä mark, whose dots
 * are two yellow insulators joined by a wire, and the name set in Saira.
 * The mark is an <img> of an SVG file so it is cached once for every page (speed rule).
 */
export function Wordmark({ light = false, size = 'md' }: { light?: boolean; size?: 'md' | 'lg' }) {
  const lg = size === 'lg'
  return (
    <span className="flex items-center gap-3">
      <img src={asset(light ? 'brand/mark-light.svg' : 'brand/mark.svg')} alt="" width={lg ? 52 : 42} height={lg ? 52 : 42} className="shrink-0" />
      <span className={`font-display leading-none ${light ? 'text-snow' : 'text-ink'}`}>
        <span className={`block font-extrabold tracking-[0.04em] ${lg ? 'text-[1.7rem]' : 'text-[1.4rem]'}`}>IDÄN</span>{' '}
        <span className={`mt-1 block font-semibold tracking-[0.19em] ${lg ? 'text-[0.82rem]' : 'text-[0.68rem]'} ${light ? 'text-haze' : 'text-slate'}`}>
          SÄHKÖPALVELU
        </span>
      </span>
    </span>
  )
}
