import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Modal from './Modal'

const navLinks = [
  { name: 'Work',     path: '/portfolio' },
  { name: 'Services', path: '/services' },
  { name: 'About',    path: '/about' },
]

const mobileLinks = [{ name: 'Home', path: '/' }, ...navLinks, { name: 'Contact', path: '/contact' }]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 pt-4 pointer-events-none">
      <motion.div
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="container-wide flex items-center justify-between text-white [&>*]:pointer-events-auto"
      >
        <Link to="/" className="flex h-14 items-center rounded-full bg-[#111] pl-4 pr-5">
          <img src="/nav-logo.webp" alt="Design Forge, home" width="299" height="144" className="h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex h-14 items-center rounded-full bg-[#111] p-1.5">
          {navLinks.map((link) => {
            const active = pathname === link.path
            return (
              <Link
                key={link.name}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full items-center rounded-full px-6 font-medium transition-colors ${
                  active ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-forge-crimson"
                  />
                )}
                <span className="relative">{link.name}</span>
              </Link>
            )
          })}
        </nav>

        <Link
          to="/contact"
          className="hidden lg:flex h-14 items-center rounded-full bg-[#111] px-7 font-semibold transition-colors hover:bg-white hover:text-black"
        >
          Start a project
        </Link>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="lg:hidden flex h-14 w-14 items-center justify-center rounded-full bg-[#111]"
        >
          <Menu size={22} />
        </button>
      </motion.div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="pointer-events-auto h-dvh max-h-none w-screen max-w-none bg-black p-5 text-white"
      >
        <div className="flex min-h-full flex-col">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-black"
          >
            <X size={22} />
          </button>
          <nav aria-label="Mobile" className="mt-auto flex flex-col pb-6">
            {mobileLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.path ? 'page' : undefined}
                className={`display py-2 text-[clamp(2.75rem,15vw,5rem)] ${
                  pathname === link.path ? 'text-forge-ember' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </Modal>
    </header>
  )
}

export default Navbar
