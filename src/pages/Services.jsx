import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { art, byId } from '../data/projects'
import { services } from '../data/services'
import { jumpTo } from '../lib/smoothScroll'

const Services = () => {
  const { hash } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) jumpTo(target.getBoundingClientRect().top + window.scrollY - 60)
  }, [hash])

  return (
    <div className="bg-black text-white">
      <SEO path="/services" />

      <PageHero tone="black" lines={['Services', 'we forge.']}>
        <p className="text-white/80">
          From a single logo to a full identity system. Every service lists exactly what you get and how long it takes.
        </p>
      </PageHero>

      <div className="container-wide pb-24 md:pb-36">
        {services.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            className="grid gap-8 border-t border-white/20 py-14 md:py-20 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <div className="lg:sticky lg:top-28">
                <h2 className="display text-[clamp(2.75rem,6.4vw,6.75rem)]">{s.title}</h2>
                <p className="mt-4 text-lg text-white/70">{s.tagline}</p>
              </div>
            </div>

            <div>
              <p className="max-w-xl text-lg leading-relaxed">{s.desc}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-semibold">You get</h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-white/80 marker:text-forge-ember">
                    {s.deliverables.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">It takes</h3>
                  <p className="mt-3 text-white/80">{s.timeline}</p>
                </div>
              </div>

              {s.art.length > 0 && (
                <div className="mt-10 flex h-40 gap-3 sm:h-56">
                  {s.art.map((id) => {
                    const p = byId(id)
                    return (
                      <Link
                        key={id}
                        to={`/portfolio?project=${id}`}
                        className="group min-w-0 flex-1 overflow-hidden bg-neutral-800"
                        style={{ background: p.bg }}
                      >
                        <img
                          src={art(p, 600)}
                          alt={p.title}
                          loading="lazy"
                          className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                            p.bg ? 'object-contain p-4' : 'object-cover object-top'
                          }`}
                        />
                      </Link>
                    )
                  })}
                </div>
              )}

              <Link to="/contact" className="btn btn-crimson mt-10">
                Start this project <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export default Services
