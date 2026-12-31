import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import HeatText from '../components/HeatText'
import SEO from '../components/SEO'
import ServiceStack from '../components/ServiceStack'
import WorkGallery from '../components/WorkGallery'
import { art, artSet, byId } from '../data/projects'
import { preloadOn } from '../lib/preload'

// ─── Hero lettering ──────────────────────────────────────
const heroLines = [['We', 'forge'], ['brands', 'that'], ['endure.']]
const letterArt = [25, 23, 6, 21, 11, 24, 18, 10, 22, 19]
// word-letter positions already filled with work on load, and with which project; the rest fill on hover
const lit = { 'forge-1': 21, 'brands-2': 18, 'that-2': 24, 'endure.-2': 25, 'endure.-4': 23 }

const letterArtUrl = (id) =>
  byId(id).image.replace('/upload/', '/upload/f_auto,q_auto,c_fill,w_320,h_400/')

preloadOn('/', ...Object.values(lit).map(letterArtUrl))

// ─── Clients and numbers ─────────────────────────────────
const clients = [
  { name: 'Rotaract District 3012', logo: '/logos/1.webp' },
  { name: 'Aggarwal Living',        logo: '/logos/2.webp' },
  { name: 'Darima Cheese',          logo: '/logos/3.webp' },
  { name: 'Cirola',                 logo: '/logos/4.webp' },
  { name: 'Namespace BPIT',         logo: '/logos/5.webp' },
  { name: 'Drishti, Rotaract Club BPIT', logo: '/logos/6.webp' },
]

const stats = [
  { value: '150+', label: 'projects delivered' },
  { value: '95%',  label: 'of clients come back' },
  { value: '6+',   label: 'years at the anvil' },
  { value: '4.5',  label: 'average rating out of 5' },
]

// ─── Featured work ───────────────────────────────────────
const featured = [
  { id: 10, name: 'Cirola',          span: 'lg:col-span-7', stacked: '', panel: '#f3c9c6', ink: 'text-black' },
  { id: 8,  name: 'Elysium',         span: 'lg:col-span-5', stacked: 'lg:flex-col lg:gap-3', panel: '#3a2229', ink: 'text-white' },
  { id: 1,  name: 'Chocworks',       span: 'lg:col-span-5', stacked: 'lg:flex-col lg:gap-3', panel: '#784724', ink: 'text-white' },
  { id: 12, name: 'Darima',          span: 'lg:col-span-7', stacked: '', panel: '#e3cfad', ink: 'text-black' },
]

const testimonials = [
  {
    quote: "Design Forge doesn't just create designs - they forge experiences. Our rebrand has completely elevated how customers perceive us.",
    from: 'Full rebrand client',
  },
  {
    quote: 'Absolutely thrilled with the service. The team was professional, creative and attentive to every detail. They delivered ahead of time.',
    from: 'Branding project client',
  },
  {
    quote: 'Highly recommend their work to anyone looking for unique and high quality designs. They exceeded every expectation.',
    from: 'Logo design client',
  },
]

const Hero = () => {
  let n = 0
  // The hover art waits until the entrance is over, so it doesn't compete with it.
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between bg-forge-crimson pt-28 pb-8 text-white lg:sticky lg:top-0">
      <div className="container-wide my-auto">
        <h1 className="display text-[min(19vw,8rem)] sm:text-[min(15.4vw,29vh)]">
          <span className="sr-only">We forge brands that endure.</span>
          {heroLines.map((line, li) => (
            <span key={line[0]} aria-hidden="true" className="line-mask">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.3 + li * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {line.map((word) => (
                  <Fragment key={word}>
                    <span className="whitespace-nowrap">
                      {[...word].map((c, ci) => {
                        const spot = `${word}-${ci}`
                        const id = lit[spot] ?? letterArt[n++ % letterArt.length]
                        return (
                          <span
                            key={ci}
                            data-c={c}
                            data-lit={spot in lit ? '' : undefined}
                            className="cast-letter"
                            style={{ '--art': settled || spot in lit ? `url("${letterArtUrl(id)}")` : 'none', '--d': `${1 + Object.keys(lit).indexOf(spot) * 0.14}s` }}
                          >
                            {c}
                          </span>
                        )
                      })}
                    </span>{' '}
                  </Fragment>
                ))}
              </motion.span>
            </span>
          ))}
        </h1>
      </div>

      <div className="container-wide flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <p className="max-w-md text-lg leading-relaxed">
          Design Forge is a Delhi studio making logos, brand identities and digital experiences: precise, original work built to last.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/portfolio" className="btn btn-white">
            See the work <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/contact" className="btn btn-black">Start a project</Link>
        </div>
      </div>
    </section>
  )
}

const Home = () => (
  <div>
    <SEO path="/" />

    {/* On large screens the hero stays put while the gallery slides over it */}
    <div className="relative">
      <Hero />
      <WorkGallery />
    </div>

    {/* ─── What the studio stands for ─────────────────── */}
    <section className="relative z-10 bg-black pt-16 pb-24 text-white md:pt-24 md:pb-36">
      <div className="container-wide">
        <HeatText
          as="h2"
          text="Great design is forged, not found. We take raw ideas and hammer them into brands people remember."
          className="display max-w-[15em] text-[clamp(2.5rem,6.6vw,7rem)] !leading-[0.92]"
        />

        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-32 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="text-white/70">{s.label}</dt>
              <dd className="display mb-1 text-[clamp(3rem,6vw,6rem)]">{s.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-20 grid grid-cols-3 items-center gap-6 md:mt-28 lg:grid-cols-6">
          {clients.map((c) => (
            <li key={c.name}>
              <img src={c.logo} alt={c.name} loading="lazy" className="mx-auto aspect-square w-full max-w-[9.5rem] object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* ─── Featured work ──────────────────────────────── */}
    <section className="bg-white py-24 text-black md:py-36">
      <div className="container-wide">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <h2 className="display text-[clamp(2.75rem,8vw,8.5rem)]">
            Made for menus,<br />walls and feeds.
          </h2>
          <Link to="/portfolio" className="btn btn-crimson shrink-0 self-start hover:!bg-black hover:!text-white md:self-auto">
            All 25 projects <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {featured.map((f) => {
            const p = byId(f.id)
            return (
              <Link
                key={f.id}
                to={`/portfolio?project=${f.id}`}
                style={{ background: f.panel }}
                className={`${f.span} ${f.ink} group flex h-[32rem] flex-col overflow-hidden lg:h-[42rem]`}
              >
                <div className={`flex flex-col gap-3 p-6 sm:flex-row sm:justify-between sm:gap-8 sm:p-8 ${f.stacked}`}>
                  <h3 className="display text-[clamp(2.25rem,3.6vw,4rem)]">{f.name}</h3>
                  <p className="max-w-[17rem] leading-relaxed">{p.desc}</p>
                </div>
                <img
                  src={art(p, 1000)}
                  srcSet={artSet(p, 500, 1000)}
                  sizes="(min-width: 640px) 27rem, 74vw"
                  alt={p.title}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className="mx-auto mt-4 h-auto w-[min(74%,27rem)] translate-y-6 rotate-2 transition-transform duration-700 ease-out group-hover:translate-y-0 group-hover:rotate-0"
                />
              </Link>
            )
          })}
        </div>
      </div>
    </section>

    {/* ─── Services ───────────────────────────────────── */}
    <section className="bg-black pt-24 pb-24 text-white md:pt-36">
      <div className="container-wide">
        <HeatText
          as="h2"
          text="From the first mark to the last poster."
          className="display mb-14 max-w-[11em] text-[clamp(2.75rem,8vw,8.5rem)] md:mb-20"
        />
        <ServiceStack />
        <Link to="/services" className="btn btn-white mt-8 hover:!bg-forge-crimson">
          See all six services <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>

    {/* ─── Client words ───────────────────────────────── */}
    <section className="bg-forge-crimson py-24 text-white md:py-36">
      <div className="container-wide">
        <h2 className="sr-only">What clients say</h2>
        <figure>
          <blockquote className="display max-w-[19em] text-[clamp(2.1rem,5.2vw,5.5rem)] !leading-[0.95]">
            {testimonials[0].quote}
          </blockquote>
          <figcaption className="mt-8 text-lg">{testimonials[0].from}</figcaption>
        </figure>
        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-2 lg:ml-auto lg:w-2/3">
          {testimonials.slice(1).map((t) => (
            <figure key={t.from}>
              <blockquote className="text-xl leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-5 text-white/80">{t.from}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  </div>
)

export default Home
