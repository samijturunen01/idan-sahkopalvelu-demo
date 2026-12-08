import { useSearchParams } from 'react-router'
import { Send } from 'lucide-react'
import { useIsClient } from '../core/hooks/useIsClient'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FormValues } from '../core/forms/types'
import { useForm } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { propertyOptions, serviceOptions, timingOptions, workForm } from '../forms'

const input =
  'mt-2 block w-full rounded-xl border-2 border-line bg-snow px-4 py-3 text-base text-ink transition-colors placeholder:text-slate/70 hover:border-haze focus:border-night-4 aria-[invalid=true]:border-error'
const label = 'block font-display text-[1.05rem] font-bold'
const optional = <span className="font-sans text-sm font-normal text-slate"> (vapaaehtoinen)</span>
const required = (
  <span className="text-volt-deep" aria-hidden="true">
    {' '}
    *
  </span>
)
const errorClass = 'mt-1.5 text-sm font-semibold text-error'

/**
 * Work request form. A ?palvelu=<value> link preselects the service: the form is remounted with the
 * preset after hydration, so the prerendered HTML and the first client render always match.
 */
export function WorkForm() {
  const [params] = useSearchParams()
  const client = useIsClient()
  const wanted = params.get('palvelu')
  const preset = client && wanted && serviceOptions.some((o) => o.value === wanted) ? wanted : null

  return <WorkFormInner key={preset ?? 'none'} initialValues={preset ? { service: preset } : undefined} />
}

function WorkFormInner({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(workForm, { initialValues })

  return (
    <form {...form.formProps} className="grid gap-7">
      <ErrorSummary
        form={form}
        heading="Tarkista nämä kohdat:"
        className="rounded-2xl border-l-4 border-error bg-[#fbeceb] p-5 text-ink [&_a]:font-semibold [&_a]:underline [&_li]:mt-1 [&_p]:font-display [&_p]:font-bold"
      />
      <p className="text-sm text-slate">
        Tähdellä (<span className="text-volt-deep">*</span>) merkityt kentät ovat pakollisia.
      </p>

      <fieldset>
        <legend className={label}>Mitä työ koskee?{required}</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((o) => (
            <label
              key={o.value}
              className="flex min-h-13 items-center gap-3 rounded-xl border-2 border-line bg-snow px-4 py-2.5 transition-colors hover:border-haze has-[:checked]:border-night has-[:checked]:bg-frost"
            >
              <input {...form.option('service', o.value)} className="h-5 w-5 shrink-0 accent-[var(--color-night)]" />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        <FieldError form={form} name="service" className={errorClass} />
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={form.ids.property} className={label}>
            Kohde{required}
          </label>
          <select {...form.input('property')} className={input}>
            <option value="">Valitse kohde</option>
            {propertyOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError form={form} name="property" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.location} className={label}>
            Kohteen paikkakunta tai kylä{required}
          </label>
          <input {...form.input('location')} placeholder="esim. Tuupovaara" className={input} />
          <FieldError form={form} name="location" className={errorClass} />
        </div>
      </div>

      <div>
        <label htmlFor={form.ids.message} className={label}>
          Kuvaile työ{required}
          <span className="mt-1 block font-sans text-sm font-normal text-slate">
            Esimerkiksi mitä asennetaan tai mikä vika on, talon ikä ja keskuksen tyyppi, jos tiedät sen.
          </span>
        </label>
        <textarea {...form.input('message')} rows={5} className={input} />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={form.ids.timing} className={label}>
            Toivottu ajankohta{optional}
          </label>
          <select {...form.input('timing')} className={input}>
            <option value="">Ei väliä</option>
            {timingOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError form={form} name="timing" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.name} className={label}>
            Nimi{required}
          </label>
          <input {...form.input('name')} className={input} />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.phone} className={label}>
            Puhelinnumero{required}
          </label>
          <input {...form.input('phone')} inputMode="tel" className={input} />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.email} className={label}>
            Sähköposti{optional}
          </label>
          <input {...form.input('email')} inputMode="email" className={input} />
          <FieldError form={form} name="email" className={errorClass} />
        </div>
      </div>

      <Honeypot form={form} />

      <div className="flex flex-col gap-4 border-t-2 border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button {...form.submitProps} className="btn btn-dark w-full shrink-0 whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
          <Send aria-hidden="true" className="h-5 w-5" />
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
        </button>
        <p className="text-sm text-slate">
          Voit myös soittaa <PhoneLink phone={site.business.phone} location="form_alt" className="link font-semibold whitespace-nowrap text-ink" /> tai
          lähettää sähköpostia <EmailLink email={site.business.email} location="form_alt" className="link font-semibold break-all text-ink" />.
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="rounded-2xl font-display text-lg font-bold empty:hidden data-[form-status=demo]:bg-frost data-[form-status=demo]:p-4 data-[form-status=error]:bg-[#fbeceb] data-[form-status=error]:p-4 data-[form-status=success]:bg-frost data-[form-status=success]:p-4"
      />
    </form>
  )
}
