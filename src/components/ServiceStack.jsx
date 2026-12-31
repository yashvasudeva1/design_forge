import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { art, artSet, byId } from '../data/projects'
import { services } from '../data/services'
import { PIN_QUERY, useMediaQuery } from '../lib/useMediaQuery'

// The four services with finished work to show; the Services page covers all six.
const cards = [
  { slug: 'logo-design',    artId: 14, tone: 'bg-white text-black' },
  { slug: 'brand-identity', artId: 5,  tone: 'bg-forge-crimson text-white' },
  { slug: 'social-media',   artId: 6,  tone: 'bg-[#1c1c1c] text-white' },
  { slug: 'poster-print',   artId: 23, tone: 'bg-white text-black' },
]

const Card = ({ card, i, progress, pinned }) => {
  const service = services.find((s) => s.slug === card.slug)
  const piece = byId(card.artId)
  const scale = useTransform(progress, [i / cards.length, 1], [1, 1 - (cards.length - 1 - i) * 0.035])

  return (
    <div className="stack-card mb-5" style={{ '--i': i }}>
      <motion.article
        style={pinned ? { scale, transformOrigin: 'top' } : undefined}
        className={`${card.tone} grid overflow-hidden rounded-[1.75rem] lg:h-[min(74vh,44rem)] lg:grid-cols-[1fr_38%]`}
      >
        <div className="flex flex-col justify-between gap-12 p-6 sm:p-10">
          <h3 className="display text-[clamp(2.75rem,7vw,7rem)]">{service.title}</h3>
          <div className="max-w-md">
            <p className="text-lg leading-relaxed">{service.desc}</p>
            <Link
              to={`/services#${service.slug}`}
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 decoration-2"
            >
              What you get <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="h-72 sm:h-96 lg:h-auto min-h-0" style={{ background: piece.bg }}>
          <img
            src={art(piece, 1000)}
            srcSet={artSet(piece, 600, 1000)}
            sizes="(min-width: 1024px) 38vw, 92vw"
            alt={`${piece.title}, a ${service.title.toLowerCase()} project`}
            loading="lazy"
            className={`h-full w-full ${piece.bg ? 'object-contain p-8' : 'object-cover'}`}
          />
        </div>
      </motion.article>
    </div>
  )
}

const ServiceStack = () => {
  const ref = useRef(null)
  const pinned = useMediaQuery(PIN_QUERY)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <div ref={ref}>
      {cards.map((card, i) => (
        <Card key={card.slug} card={card} i={i} progress={scrollYProgress} pinned={pinned} />
      ))}
    </div>
  )
}

export default ServiceStack
