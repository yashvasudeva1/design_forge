import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { art, artSet, byId } from '../data/projects'
import { jumpTo } from '../lib/smoothScroll'
import { PIN_QUERY, useMediaQuery } from '../lib/useMediaQuery'

// h: height in vh, y: drop from the top of the row in vh
const pieces = [
  { id: 21, h: 66, y: 4 },
  { id: 14, h: 38, y: 24 },
  { id: 23, h: 58, y: 0 },
  { id: 5,  h: 44, y: 20 },
  { id: 22, h: 68, y: 3 },
  { id: 6,  h: 42, y: 8 },
  { id: 24, h: 60, y: 10 },
  { id: 10, h: 50, y: 0 },
  { id: 13, h: 36, y: 28 },
  { id: 25, h: 66, y: 4 },
]

const WorkGallery = () => {
  const pinned = useMediaQuery(PIN_QUERY)
  const section = useRef(null)
  const track = useRef(null)
  const [travel, setTravel] = useState(0)

  useEffect(() => {
    const measure = () => setTravel(Math.max(0, track.current.scrollWidth - window.innerWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (p) => -p * travel)
  // The row leans with scroll speed and settles when scrolling stops.
  const velocity = useSpring(useVelocity(scrollYProgress), { stiffness: 220, damping: 40 })
  const skewX = useTransform(velocity, [-0.6, 0.6], [4, -4])

  // Tabbing to a poster that is off to the side has to move the page, not the row.
  const revealOnTab = (e) => {
    if (!pinned || !e.target.matches(':focus-visible')) return
    const wanted = e.target.offsetLeft - (window.innerWidth - e.target.offsetWidth) / 2
    const top = section.current.getBoundingClientRect().top + window.scrollY
    jumpTo(top + Math.min(travel, Math.max(0, wanted)))
  }

  return (
    <section
      ref={section}
      aria-label="Selected work"
      className="relative z-10 bg-black text-white"
      style={pinned ? { height: `calc(100vh + ${travel}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? 'sticky top-0 flex h-screen items-center overflow-clip'
            : 'overflow-x-auto snap-x snap-mandatory scroll-px-5 scrollbar-hide py-16'
        }
      >
        <motion.div
          ref={track}
          style={pinned ? { x, skewX } : undefined}
          className={`relative flex w-max items-start ${pinned ? 'gap-[5vw] px-[6vw] pt-[6vh]' : 'gap-5 px-5'}`}
        >
          {pieces.map(({ id, h, y }) => {
            const p = byId(id)
            return (
              <Link
                key={id}
                to={`/portfolio?project=${id}`}
                onFocus={revealOnTab}
                className="group block shrink-0 snap-start"
                style={pinned ? { marginTop: `${y}vh` } : undefined}
              >
                <div
                  className="overflow-hidden"
                  style={{
                    height: pinned ? `${h}vh` : 'min(92vw, 60vh)',
                    aspectRatio: `${p.w} / ${p.h}`,
                    background: p.bg,
                  }}
                >
                  <img
                    src={art(p, 900)}
                    srcSet={artSet(p, 500, 900)}
                    sizes={`calc(${pinned ? `${h}vh` : 'min(92vw, 60vh)'} * ${p.w / p.h})`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-3 font-semibold">{p.title}</p>
              </Link>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default WorkGallery
