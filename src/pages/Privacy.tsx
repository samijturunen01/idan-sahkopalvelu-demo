import { PageHeader } from '../components/ui'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { forms } from '../forms'

const allForms = Object.values(forms)
const fieldNames = ['työn aihe', 'kohteen tyyppi', 'kohteen paikkakunta', 'työn kuvaus', 'toivottu ajankohta', 'nimi', 'puhelinnumero', 'sähköpostiosoite']

export function Privacy() {
  const notice = usePrivacyNotice(allForms, fieldNames)
  return (
    <>
      <PageHeader eyebrow="Tietosuoja" title={<span className="text-[0.78em] sm:text-[1em]">{notice.title}</span>} />
      <section className="py-12 md:py-16">
        <div className="wrap">
          <PrivacyNotice
            forms={allForms}
            fieldNames={fieldNames}
            className="max-w-3xl space-y-4 text-lg"
            headingClassName="mt-10 font-display text-2xl font-extrabold"
            listClassName="wirelist"
            linkClassName="link font-semibold"
          />
        </div>
      </section>
    </>
  )
}
