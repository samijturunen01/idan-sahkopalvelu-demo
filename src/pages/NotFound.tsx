import { Link } from 'react-router'
import { CallButton, Eyebrow, PoleLine } from '../components/ui'

export function NotFound() {
  return (
    <section aria-labelledby="nf-otsikko" className="on-night relative overflow-hidden bg-night text-snow">
      <div className="wrap relative z-10 pt-16 pb-36 md:pt-24 md:pb-44">
        <Eyebrow>Virhe 404</Eyebrow>
        <h1 id="nf-otsikko" className="mt-5 max-w-3xl text-[clamp(2.1rem,6vw,4.4rem)]">
          Tästä linjasta puuttuu pätkä.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-cloud">Hakemaasi sivua ei löytynyt. Se on voinut siirtyä, tai osoitteessa on kirjoitusvirhe.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary">
            Etusivulle
          </Link>
          <Link to="/palvelut" className="btn btn-ghost">
            Palvelut
          </Link>
          <CallButton location="404" />
        </div>
      </div>
      <PoleLine />
    </section>
  )
}
