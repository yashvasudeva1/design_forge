import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const COLD = '#4a4a4a'
const EMBER = '#e5484d'
const WHITE = '#ffffff'

const Word = ({ progress, start, end, children }) => {
  const color = useTransform(progress, [start, (start + end) / 2, end], [COLD, EMBER, WHITE])
  return <motion.span style={{ color }}>{children} </motion.span>
}

// Words go from cold metal, through ember, to white as the line scrolls up the screen.
const HeatText = ({ as: Tag = 'p', text, className = '' }) => {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')

  return (
    <Tag ref={ref} className={className}>
      {reduced
        ? text
        : words.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              start={(i / words.length) * 0.8}
              end={(i / words.length) * 0.8 + 0.2}
            >
              {word}
            </Word>
          ))}
    </Tag>
  )
}

export default HeatText
