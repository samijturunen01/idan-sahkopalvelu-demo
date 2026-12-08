import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { services } from '../data/services'
import { Photo, QuoteLink } from './ui'

/**
 * Service list as tabs (Master Prompt §9): all panels share one grid cell (same height for every
 * service), a mouse hover previews a service after a short intent delay without selecting it, and
 * leaving the whole selector returns to the selected service. Touch, pen and keyboard select.
 */
export function ServiceSelector() {
  const base = useId()
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const shown = preview ?? selected

  function select(i: number, focus = false) {
    window.clearTimeout(timer.current)
    setPreview(null)
    setSelected(i)
    track('service_interest', { service: services[i].id })
    if (focus) tabs.current[i]?.focus()
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = services.length - 1
    const next = { ArrowDown: i === last ? 0 : i + 1, ArrowRight: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next, true)
  }

  function onEnter(e: PointerEvent, i: number) {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(i === selected ? null : i), 100)
  }

  function onLeaveAll() {
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)] lg:gap-8" onPointerLeave={onLeaveAll} data-service-selector="">
      <div role="tablist" aria-label="Sähkötöiden osa-alueet" aria-orientation="vertical" className="grid content-start gap-2">
        {services.map((s, i) => {
          const isSelected = i === selected
          const isPreview = preview === i
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={isSelected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={isSelected ? 0 : -1}
              data-preview={isPreview ? 'true' : undefined}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              onPointerEnter={(e) => onEnter(e, i)}
              className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl px-5 py-4 text-left transition-colors md:py-5 ${
                isSelected ? 'bg-night text-snow' : isPreview ? 'bg-frost text-ink ring-2 ring-night-4 ring-inset' : 'bg-snow text-ink hover:bg-frost'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-3 w-8 shrink-0 items-center justify-between before:h-2.5 before:w-2.5 before:rounded-full after:h-2.5 after:w-2.5 after:rounded-full ${
                  isSelected ? 'before:bg-volt after:bg-volt' : 'before:bg-line after:bg-line group-hover:before:bg-volt-deep group-hover:after:bg-volt-deep'
                }`}
              />
              <span className="font-display text-lg font-bold md:text-xl">{s.short}</span>
            </button>
          )
        })}
      </div>

      <div className="panel-stack">
        {services.map((s, i) => {
          const visible = i === shown
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              data-hidden={visible ? 'false' : 'true'}
              inert={!visible}
              tabIndex={visible ? 0 : -1}
              className="grid gap-6 rounded-3xl bg-snow p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:p-6"
            >
              <Photo
                name={s.image}
                alt={s.imageAlt}
                sizes="(min-width: 1240px) 390px, (min-width: 1024px) 30vw, (min-width: 768px) 42vw, calc(100vw - 4.5rem)"
                aspect="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[21rem]"
                reveal={false}
              />
              <div className="flex flex-col md:py-2">
                <h3 className="text-[1.5rem] md:text-[1.8rem]">{s.title}</h3>
                <p className="mt-3 text-slate">{s.lead}</p>
                <ul className="wirelist mt-5">
                  {s.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
                  <QuoteLink location={`service_${s.id}`} service={s.formValue}>
                    Pyydä tarjous
                  </QuoteLink>
                  <Link to={`/palvelut#${s.id}`} className="link font-semibold">
                    Lisää: {s.short.toLowerCase()}
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
