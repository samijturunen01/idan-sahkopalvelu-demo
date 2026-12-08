import { useEffect, useId, type CSSProperties } from 'react'
import { endIntro, hasIntro } from '../core/intro'

/**
 * Signature hero moment – "Linja syttyy" (the line lights up). A rural power line crosses the
 * vaara hills of Tuupovaara towards the eastern sunrise. On a fresh home load the wires draw from
 * pole to pole, each pole's two insulators (the Ä dots of the brand mark) switch to yellow as the
 * current reaches them, and the sun rises behind the hills. CSS only (styles/index.css →
 * html.intro), ~1.45 s, once. Purely decorative: the final state is this static drawing, which is
 * what reduced motion and every other visit show.
 */

const W = 1600
const H = 300

// Smooth, deterministic ridge lines (no randomness: the prerendered and hydrated SVG must match).
const backRidge = (x: number) => 150 - 26 * Math.sin(x / 230 + 0.6) - 16 * Math.sin(x / 91 + 2.1) - 10 * Math.sin(x / 41)
const frontRidge = (x: number) => 222 - 20 * Math.sin(x / 300 + 2.4) - 9 * Math.sin(x / 113 + 0.3)

const r = (n: number) => Math.round(n * 10) / 10

function hillPath(fn: (x: number) => number) {
  let d = `M0 ${r(fn(0))}`
  for (let x = 20; x <= W; x += 20) d += `L${x} ${r(fn(x))}`
  return `${d}V${H}H0Z`
}

/** Spruce tops along the back ridge: narrow triangles of varying height. */
function treeline() {
  let d = ''
  for (let x = 8; x < W; x += 13) {
    const h = 10 + 9 * Math.abs(Math.sin(x * 0.37)) + 6 * Math.abs(Math.sin(x * 0.11))
    const base = backRidge(x) + 3
    d += `M${x - 5} ${r(base)}L${x} ${r(base - h)}L${x + 5} ${r(base)}Z`
  }
  return d
}

const POLES = [70, 330, 590, 850, 1110, 1370]
const POLE_H = 74
const ARM = 22

const top = (x: number) => frontRidge(x) - POLE_H

/** `still`: a second, static copy (closing CTA) – it never takes part in the intro. */
export function HeroPanorama({ className = '', still = false }: { className?: string; still?: boolean }) {
  const glow = `glow${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  useEffect(() => {
    if (still || !hasIntro()) return
    const t = window.setTimeout(endIntro, 1550)
    return () => window.clearTimeout(t)
  }, [still])

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMaxYMax slice" className={`${still ? '' : 'pano '}${className}`} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={glow} cx="1395" cy="160" r="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffc62b" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#ffc62b" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffc62b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dawn in the east */}
      <rect className="sun-glow" x="900" y="0" width="700" height={H} fill={`url(#${glow})`} />
      <circle className="sun" cx="1395" cy="168" r="58" fill="var(--color-volt)" />

      {/* The vaara: back ridge with spruces, front ridge */}
      <path d={hillPath(backRidge)} fill="var(--color-night-3)" />
      <path d={treeline()} fill="var(--color-night-3)" />
      <path d={hillPath(frontRidge)} fill="var(--color-night-2)" />

      {/* Wires (two conductors) from pole to pole, drawn in order towards the east */}
      <g fill="none" stroke="var(--color-cloud)" strokeWidth="1.6" strokeLinecap="round">
        {POLES.slice(0, -1).map((x, i) => {
          const x2 = POLES[i + 1]
          const y1 = top(x) - 2
          const y2 = top(x2) - 2
          const mid = (x + x2) / 2
          const sag = Math.max(y1, y2) + 34
          const style = { '--i': i } as CSSProperties
          return [-ARM + 6, ARM - 6].map((o) => (
            <path key={`${x}-${o}`} className="wire" style={style} pathLength={1} d={`M${x + o} ${r(y1)}Q${mid + o} ${r(sag)} ${x2 + o} ${r(y2)}`} />
          ))
        })}
        {/* The line continues out of the picture towards the sunrise */}
        <path
          className="wire"
          style={{ '--i': POLES.length - 1 } as CSSProperties}
          pathLength={1}
          d={`M${POLES[POLES.length - 1] + ARM - 6} ${r(top(POLES[POLES.length - 1]) - 2)}Q${W - 60} ${r(top(POLES[POLES.length - 1]) + 30)} ${W + 40} ${r(top(POLES[POLES.length - 1]) + 4)}`}
        />
      </g>

      {/* Wooden poles with cross-arms and two insulators each */}
      {POLES.map((x, i) => {
        const y = top(x)
        return (
          <g key={x}>
            <path d={`M${x} ${r(frontRidge(x) + 4)}V${r(y - 6)}M${x - ARM} ${r(y + 2)}H${x + ARM}`} stroke="#0d1230" strokeWidth="5" strokeLinecap="round" />
            {[-ARM + 6, ARM - 6].map((o) => (
              <circle key={o} className="insulator" style={{ '--i': Math.max(0, i - 1) } as CSSProperties} cx={x + o} cy={r(y - 2)} r="4.4" fill="var(--color-volt)" />
            ))}
          </g>
        )
      })}
    </svg>
  )
}
