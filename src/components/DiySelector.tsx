import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ShieldAlert } from 'lucide-react'
import { track } from '../core/analytics'
import { ExternalLink } from '../core/media/links'
import { TUKES_DIY } from '../data/faq'
import { QuoteLink } from './ui'

/**
 * "Saanko tehdä itse?" – the visitor picks a common job and sees whether Tukes allows an ordinary
 * user to do it. Facts: Tukes, "Mitä sähkötöitä saan tehdä itse" (checked 8.12.2026).
 * Not a service list → no hover preview: the content changes only on click, tap or keyboard.
 * All answers share one grid cell, so choosing never moves the page below.
 */
const jobs = [
  {
    id: 'pistorasia',
    label: 'Kiinteän pistorasian tai valokatkaisijan vaihto',
    diy: false,
    answer: 'Ei saa tehdä itse. Tukesin mukaan tavallinen sähkönkäyttäjä ei saa vaihtaa edes kiinteää pistorasiaa tai valokatkaisijaa.',
  },
  {
    id: 'kiuas',
    label: 'Kiukaan tai lieden asennus',
    diy: false,
    answer: 'Ei saa tehdä itse. Sähkökiukaat ja liedet ovat kiinteitä sähköasennuksia, jotka kuuluvat sähköalan ammattilaiselle.',
  },
  {
    id: 'kattovalo',
    label: 'Kiinteän kattovalaisimen asennus',
    diy: false,
    answer: 'Kiinteä valaisin on kiinteä sähköasennus, joten se kuuluu ammattilaiselle. Itse saa liittää vain sisustusvalaisimen kattorasian sokeripalaan tai valaisinpistorasiaan.',
  },
  {
    id: 'jatkojohto',
    label: 'Yksivaiheisen jatkojohdon korjaus',
    diy: true,
    answer: 'Saa tehdä itse, jos tietää varmasti osaavansa. Yksivaiheisen jatkojohdon korjaus ja teko kuuluvat Tukesin listaan töistä, jotka jokainen sähkönkäyttäjä saa tehdä.',
  },
  {
    id: 'pistotulppa',
    label: 'Laitteen rikkoutuneen johdon ja pistotulpan vaihto',
    diy: true,
    answer: 'Saa tehdä itse yksivaiheiseen laitteeseen, kun työ tehdään ohjeiden mukaan. Kiinteästi asennetut laitteet ja kolmivaiheiset liitännät kuuluvat ammattilaiselle.',
  },
  {
    id: 'kaapelioja',
    label: 'Kaapeliojan kaivaminen pihalle',
    diy: true,
    answer: 'Ojan saa kaivaa itse – Tukes luettelee kaapeliojan kaivamisen töihin, jotka jokainen saa tehdä. Kaapelin asennus ja kytkentä kuuluvat sähköurakoitsijalle.',
  },
] as const

export function DiySelector() {
  const base = useId()
  const [selected, setSelected] = useState(0)
  const options = useRef<Array<HTMLButtonElement | null>>([])

  function select(i: number, focus = false) {
    setSelected(i)
    track('cta_click', { location: 'diy_selector', label: jobs[i].id })
    if (focus) options.current[i]?.focus()
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = jobs.length - 1
    const next = { ArrowDown: i === last ? 0 : i + 1, ArrowRight: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next, true)
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8" data-diy-selector="">
      <div role="tablist" aria-label="Valitse sähkötyö" aria-orientation="vertical" className="grid content-start gap-2">
        {jobs.map((j, i) => {
          const isSelected = i === selected
          return (
            <button
              key={j.id}
              ref={(el) => {
                options.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={isSelected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex min-h-14 items-center justify-between gap-4 rounded-xl border-2 px-4 py-3 text-left font-medium transition-colors ${
                isSelected ? 'border-volt bg-night-2 text-snow' : 'border-night-3 bg-transparent text-cloud hover:border-haze hover:text-snow'
              }`}
            >
              <span>{j.label}</span>
              <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${isSelected ? 'bg-volt' : 'bg-night-3'}`} />
            </button>
          )
        })}
      </div>

      <div className="panel-stack">
        {jobs.map((j, i) => {
          const visible = i === selected
          return (
            <div
              key={j.id}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              data-hidden={visible ? 'false' : 'true'}
              inert={!visible}
              tabIndex={visible ? 0 : -1}
              className="flex flex-col rounded-3xl bg-snow p-6 text-ink md:p-8"
            >
              <p
                className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 font-display text-sm font-bold tracking-wide uppercase ${
                  j.diy ? 'bg-[#e3f0dc] text-[#2d5a1f]' : 'bg-volt text-night'
                }`}
              >
                {j.diy ? <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} /> : <ShieldAlert aria-hidden="true" className="h-4 w-4" strokeWidth={2.4} />}
                {j.diy ? 'Saa tehdä itse' : 'Tilaa ammattilainen'}
              </p>
              <h3 className="mt-5 text-[1.45rem] md:text-[1.7rem]">{j.label}</h3>
              <p className="mt-3 text-slate">{j.answer}</p>
              <p className="mt-4 text-sm text-slate">
                Lähde:{' '}
                <ExternalLink href={TUKES_DIY} className="link font-semibold">
                  Tukes – Mitä sähkötöitä saan tehdä itse
                </ExternalLink>
              </p>
              <div className="mt-auto pt-7">
                <QuoteLink location={`diy_${j.id}`} variant="dark">
                  {j.diy ? 'Haluan silti ammattilaisen' : 'Pyydä tarjous työstä'}
                </QuoteLink>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
