import { motion } from 'framer-motion'

const tones = {
  crimson: 'bg-forge-crimson text-white',
  white: 'bg-white text-black',
  black: 'bg-black text-white',
}

const PageHero = ({ tone, lines, children }) => (
  <section className={`${tones[tone]} pt-36 md:pt-44 pb-14 md:pb-20`}>
    <div className="container-wide">
      <h1 className="display text-[clamp(3.25rem,12.5vw,13rem)]">
        {lines.map((line, i) => (
          <span key={line} className="line-mask">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}{' '}
            </motion.span>
          </span>
        ))}
      </h1>
      <div className="mt-10 md:mt-14 md:ml-auto md:w-1/2 max-w-xl text-lg leading-relaxed">{children}</div>
    </div>
  </section>
)

export default PageHero
