import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import HeatText from '../components/HeatText'
import LogoParticle from '../components/LogoParticle'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { useMediaQuery } from '../lib/useMediaQuery'
import { preloadOn } from '../lib/preload'

preloadOn('/about', '/studio.webp')

const values = [
  {
    title: 'Mission',
    desc: 'To forge meaningful visual identities that empower brands to stand out, connect authentically, and leave lasting impressions.',
  },
  {
    title: 'Philosophy',
    desc: 'Great design emerges from the fusion of creative fire and disciplined precision. Every pixel is intentional, every choice deliberate.',
  },
  {
    title: 'Approach',
    desc: 'We dive deep into your brand\'s essence, understanding your vision before crafting solutions that are both stunning and strategic.',
  },
  {
    title: 'Commitment',
    desc: 'Excellence is non-negotiable. We pour passion into every project, ensuring each deliverable exceeds your expectations.',
  },
]

const process = [
  { title: 'Research', desc: 'Brand audit, market analysis, competitor research.' },
  { title: 'Sketch',   desc: 'Rapid ideation, mood boards, concept exploration.' },
  { title: 'Forge',    desc: 'Precision crafting, digital refinement, color systems.' },
  { title: 'Polish',   desc: 'Iteration, client review, quality assurance.' },
  { title: 'Deliver',  desc: 'Final files, brand guidelines, ongoing support.' },
]

// The rod beside the steps heats up as you work through them.
const Process = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })

  return (
    <div ref={ref} className="relative pl-8 md:pl-16">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-neutral-200">
        <motion.div className="h-full origin-top bg-forge-crimson" style={{ scaleY: scrollYProgress }} />
      </div>
      <ol className="space-y-14 md:space-y-20">
        {process.map((step, i) => (
          <li key={step.title}>
            <h3 className="display text-[clamp(2.75rem,7vw,7rem)]">{i + 1}. {step.title}</h3>
            <p className="mt-3 text-lg text-neutral-700">{step.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

const About = () => {
  const wide = useMediaQuery('(min-width: 1024px)')

  return (
    <div className="bg-black text-white">
      <SEO path="/about" />

      <PageHero tone="crimson" lines={['Where fire', 'meets', 'precision.']}>
        <p>
          Design Forge was born from a simple belief: great design is forged, not found. Like skilled blacksmiths transforming raw metal into refined masterpieces, we take your ideas and shape them into powerful visual identities.
        </p>
        <p className="mt-5">
          Yash Vasudeva founded the studio in Delhi in 2020.
        </p>
      </PageHero>

      <img
        src="/studio.webp"
        alt="Illustration of a designer in a Design Forge t-shirt working at a laptop in the studio"
        width="1448"
        height="1086"
        className="h-auto max-h-[90vh] w-full object-cover"
      />

      <section className="py-24 md:py-36">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-12">
          <HeatText
            as="h2"
            text="We don't just design. We forge brands that stand the test of time."
            className="display text-[clamp(2.75rem,6.6vw,7rem)] !leading-[0.92] lg:col-span-8"
          />
          {wide && (
            <div className="h-[30rem] lg:col-span-4" aria-hidden="true">
              <LogoParticle
                width="100%"
                height="100%"
                imageConfig={{
                  image: '/Graphic (11).png',
                  mode: 'fit',
                  sizeUnit: '%',
                  widthPct: 100,
                  heightPct: 100,
                  scale: 11,
                }}
                particleCount={180}
                particleSize={3}
                particleShape="circle"
                particleColor="original"
                hoverEnabled={false}
                repulsionEnabled={true}
                repulsionConfig={{ repulsionForce: 8, repulsionRadius: 60, repulsionMode: 'outside' }}
              />
            </div>
          )}
        </div>

        <dl className="container-wide mt-20 grid gap-x-12 gap-y-12 md:mt-28 md:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="border-t border-white/20 pt-6">
              <dt className="display text-4xl md:text-5xl">{v.title}</dt>
              <dd className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">{v.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-white py-24 text-black md:py-36">
        <div className="container-wide grid gap-14 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.5rem,4.4vw,4.75rem)] lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            Five steps from raw idea to finished brand.
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <Process />
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
