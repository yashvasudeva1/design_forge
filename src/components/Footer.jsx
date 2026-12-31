import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowRight, Instagram, Mail, MapPin } from 'lucide-react'

const Footer = () => {
  const year = new Date().getFullYear()

  const navLinks = [
    { name: 'Home',      path: '/' },
    { name: 'About',     path: '/about' },
    { name: 'Services',  path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact',   path: '/contact' },
  ]

  const services = [
    'Logo Design',
    'Brand Identity',
    'Social Media',
    'UI/UX Design',
    'Poster Design',
    'Design Consultancy',
  ]

  return (
    <footer className="relative bg-[#0B0909] text-white border-t border-white/[0.08] overflow-hidden flex flex-col justify-between">
      <div className="container-tight w-full pt-16 sm:pt-20 md:pt-24 pb-0">
        
        {/* ═══════════════════════════════════════════════════ */}
        {/* TOP SECTION: Call to Action / Invitation            */}
        {/* ═══════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start justify-between pb-12 md:pb-16">
          
          {/* Left: Headline in classic editorial serif */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.75rem] font-normal tracking-tight text-white leading-[1.03]">
              Your Forge awaits.
            </h2>
          </motion.div>

          {/* Right: Copy & Classic Rectangular Button */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            className="lg:col-span-5 flex flex-col items-start gap-6 lg:pl-6 pt-1"
          >
            <p className="text-white/50 text-sm md:text-[0.95rem] leading-relaxed max-w-md">
              Design Forge is an independent visual identity &amp; branding studio based in Delhi. Tell us what you&apos;d forge with us, and we&apos;ll craft what endures.
            </p>
            
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-white text-black hover:bg-white/90 transition-all duration-300 font-mono text-xs uppercase tracking-widest px-8 py-3.5 font-medium group"
            >
              <span>Start a Project</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

        </div>

        {/* ═══════════════════════════════════════════════════ */}
        {/* HAIRLINE DIVIDER                                    */}
        {/* ═══════════════════════════════════════════════════ */}
        <div className="border-t border-white/[0.08] my-8 md:my-12" />

        {/* ═══════════════════════════════════════════════════ */}
        {/* MIDDLE SECTION: Editorial Info, Contacts & Nav      */}
        {/* ═══════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-8 md:pb-12 text-xs leading-relaxed">
          
          {/* Left Column: Studio Manifesto / Credits */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-5">
            <p className="text-white/40 text-xs sm:text-[13px] leading-relaxed max-w-xl">
              The work on this page belongs to the artisans who forged it: Design Forge studio and our collaborative partners across Delhi and worldwide. Specializing in visual identities, typography, brand systems, and tactile digital craftsmanship. If you have an ambitious vision or project commission, write to{' '}
              <a 
                href="mailto:designforge250@gmail.com" 
                className="text-white/60 hover:text-white underline underline-offset-2 transition-colors"
              >
                designforge250@gmail.com
              </a>.
            </p>

            {/* Direct Contact & Location info */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono text-[11px] text-white/35">
              <span className="flex items-center gap-1.5 text-white/50">
                <MapPin size={11} className="text-white/40" /> Delhi, India
              </span>
              <span className="text-white/15">/</span>
              <a 
                href="tel:+919318378900" 
                className="hover:text-white transition-colors"
              >
                +91 93183 78900
              </a>
              <span className="text-white/15">/</span>
              <a 
                href="tel:+919910695553" 
                className="hover:text-white transition-colors"
              >
                +91 99106 95553
              </a>
            </div>
          </div>

          {/* Right Column: Navigation Links, Copyright & Utilities */}
          <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-between gap-6 md:items-end">
            
            {/* Nav & Services */}
            <div className="flex flex-col gap-3 md:items-end">
              <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-xs uppercase font-mono tracking-widest text-white/45 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:justify-end text-[11px] text-white/25 font-mono">
                {services.slice(0, 4).map((s, idx) => (
                  <span key={s} className="flex items-center gap-2">
                    <Link to="/services" className="hover:text-white/50 transition-colors">
                      {s}
                    </Link>
                    {idx < 3 && <span className="text-white/10">·</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* Copyright & Back to Top */}
            <div className="flex flex-wrap items-center justify-between md:justify-end gap-6 pt-3 border-t border-white/[0.04] md:border-none w-full">
              <p className="text-white/30 text-xs font-mono">
                &copy; {year} Design Forge. All rights reserved.
              </p>

              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/thedesignforge/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-white/30 hover:text-white transition-colors"
                >
                  <Instagram size={13} />
                </a>
                <a
                  href="mailto:designforge250@gmail.com"
                  aria-label="Email"
                  className="text-white/30 hover:text-white transition-colors"
                >
                  <Mail size={13} />
                </a>

                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center gap-1.5 text-xs text-white/30 hover:text-white transition-colors font-mono tracking-wider uppercase group ml-2"
                >
                  <span>Back to top</span>
                  <ArrowUp size={11} className="group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* BOTTOM SECTION: FULL WIDTH SVG "Design Forge" COVERING BASE */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <div className="w-full select-none pointer-events-none mt-auto overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 240"
          className="w-full h-auto block"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Design Forge"
        >
          <defs>
            {/* Monotonous lighter shade of #0B0909 */}
            <linearGradient id="dfFaceMonotone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#282222" />
              <stop offset="40%" stopColor="#201a1a" />
              <stop offset="100%" stopColor="#161212" />
            </linearGradient>

            {/* Crisp vector deboss depth filter */}
            <filter id="clean-svg-depth" x="-10%" y="-10%" width="120%" height="130%">
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 1 0"
                result="alpha"
              />

              {/* Top inner sunken shadow */}
              <feOffset in="alpha" dx="0" dy="4" result="offset-down" />
              <feComposite in="alpha" in2="offset-down" operator="out" result="top-bevel" />
              <feGaussianBlur in="top-bevel" stdDeviation="2.5" result="blur-top" />
              <feColorMatrix
                in="blur-top"
                type="matrix"
                values="0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0.95 0"
                result="top-shadow"
              />

              {/* Bottom rim highlight */}
              <feOffset in="alpha" dx="0" dy="-1.8" result="offset-up" />
              <feComposite in="alpha" in2="offset-up" operator="out" result="bot-bevel" />
              <feGaussianBlur in="bot-bevel" stdDeviation="1" result="blur-bot" />
              <feColorMatrix
                in="blur-bot"
                type="matrix"
                values="1 1 1 0 0.95
                        1 1 1 0 0.95
                        1 1 1 0 0.95
                        0 0 0 0 0.35 0"
                result="bot-highlight"
              />

              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="top-shadow" />
                <feMergeNode in="bot-highlight" />
              </feMerge>
            </filter>
          </defs>

          {/* 
            Clean SVG Text - Spans 100% full width edge-to-edge
            Title Case "Design Forge"
          */}
          <text
            x="720"
            y="200"
            textAnchor="middle"
            textLength="1410"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="220"
            fontWeight="400"
            fill="url(#dfFaceMonotone)"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="1.4"
            filter="url(#clean-svg-depth)"
          >
            Design Forge
          </text>
        </svg>
      </div>

    </footer>
  )
}

export default Footer