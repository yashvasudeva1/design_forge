import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, CheckCircle, AlertCircle, Phone, Mail, Clock } from 'lucide-react'
import PageHero from '../components/PageHero'
import Faq from '../components/Faq'
import SEO from '../components/SEO'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      const res = await fetch('https://formspree.io/f/mgozjwpg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) setSubmitted(true)
      else throw new Error('Submission failed')
    } catch {
      setErrors({ submit: 'Failed to send. Please email us directly.' })
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  return (
    <div className="bg-black">
      <SEO path="/contact" />

      <PageHero tone="crimson" lines={["Let's forge", 'your brand.']}>
        <p>Tell us about your project and we'll reply within 24–48 hours with a scoped direction and next steps.</p>
      </PageHero>

      {/* ── MAIN CONTENT ─────────────────────────────────── */}
      <section className="py-20 bg-black" ref={ref}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 xl:gap-24">

            {/* ── FORM ───────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="border border-white/10 p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-16 h-16 mx-auto mb-8 flex items-center justify-center border border-green-500/30"
                  >
                    <CheckCircle size={32} className="text-green-500" />
                  </motion.div>
                  <h3 className="display text-4xl mb-4">
                    Message received
                  </h3>
                  <p className="text-white/80 leading-relaxed max-w-sm mx-auto mb-8">
                    We'll review your brief within 24–48 hours and respond with a scoped direction and next steps.
                  </p>
                  <div className="text-left max-w-sm mx-auto border-t border-white/5 pt-8">
                    <p className="text-white/70 mb-4">To accelerate review, share:</p>
                    <ul className="space-y-2">
                      {['Brand or website links', 'Timeline priority', 'Decision-maker contact'].map(item => (
                        <li key={item} className="flex items-center gap-3 text-white/80">
                          <span className="w-1 h-1 rounded-full bg-forge-crimson" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', company: '', message: '' }) }}
                    className="mt-10 min-h-11 underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-0">
                  {/* Name + Email */}
                  <div className="grid md:grid-cols-2 gap-8 pb-10 border-b border-white/5">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-white/80">
                        Your name <span className="text-forge-ember" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined}
                        type="text" name="name" value={form.name} onChange={handleChange}
                        placeholder="John Doe"
                        className={`forge-input ${errors.name ? 'border-red-500/60' : ''}`}
                      />
                      {errors.name && (
                        <p id="name-error" className="flex items-center gap-1 text-red-400 text-sm mt-2">
                          <AlertCircle size={11} /> {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-white/80">
                        Email address <span className="text-forge-ember" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined}
                        type="email" name="email" value={form.email} onChange={handleChange}
                        placeholder="john@company.com"
                        className={`forge-input ${errors.email ? 'border-red-500/60' : ''}`}
                      />
                      {errors.email && (
                        <p id="email-error" className="flex items-center gap-1 text-red-400 text-sm mt-2">
                          <AlertCircle size={11} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Company */}
                  <div className="py-10 border-b border-white/5">
                    <label htmlFor="company" className="mb-2 block text-white/80">Company name</label>
                    <input
                      id="company" autoComplete="organization"
                      type="text" name="company" value={form.company} onChange={handleChange}
                      placeholder="Your Company (optional)"
                      className="forge-input"
                    />
                  </div>



                  {/* Message */}
                  <div className="py-10">
                    <label htmlFor="message" className="mb-2 block text-white/80">
                      Project details <span className="text-forge-ember" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message" required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined}
                      name="message" value={form.message} onChange={handleChange}
                      placeholder="Tell us about your project, goals, and any inspiration you have..."
                      rows={6}
                      className={`forge-textarea ${errors.message ? 'border-red-500/60' : ''}`}
                    />
                    {errors.message && (
                      <p id="message-error" className="flex items-center gap-1 text-red-400 text-sm mt-2">
                        <AlertCircle size={11} /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  {errors.submit && (
                    <p role="alert" className="text-red-400 mb-4">{errors.submit}</p>
                  )}
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileTap={{ scale: submitting ? 1 : 0.98 }}
                    className="btn btn-crimson disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <Send size={14} />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* ── CONTACT INFO ────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 space-y-0 divide-y divide-white/5 border-t border-white/5"
            >
              {/* Direct contact */}
              <div className="py-10">
                <h2 className="display mb-6 text-3xl">Direct contact</h2>
                <div className="space-y-5">
                  <a
                    href="mailto:designforge250@gmail.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-8 h-8 flex items-center justify-center border border-white/10 group- transition-colors flex-shrink-0">
                      <Mail size={13} className="text-forge-ember" />
                    </div>
                    <div>
                      <p className="text-white/70 mb-1">Email</p>
                      <p className="text-lg group-hover:text-forge-ember transition-colors">
                        designforge250@gmail.com
                      </p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4 group">
                    <div className="w-8 h-8 flex items-center justify-center border border-white/10 flex-shrink-0">
                      <Phone size={13} className="text-forge-ember" />
                    </div>
                    <div>
                      <p className="text-white/70 mb-1">Phone</p>
                      <div className="flex flex-col gap-1">
                        <a href="tel:+919318378900" className="text-lg hover:text-forge-ember transition-colors">
                          +91 93183 78900
                        </a>
                        <a href="tel:+919910695553" className="text-lg hover:text-forge-ember transition-colors">
                          +91 99106 95553
                        </a>
                        <a href="tel:+918368763677" className="text-lg hover:text-forge-ember transition-colors">
                          +91 83687 63677
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Working hours */}
              <div className="py-10">
                <h2 className="display mb-6 text-3xl">Working hours</h2>
                <div className="space-y-3">
                  {[
                    { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
                    { day: 'Saturday',        hours: '10:00 AM – 2:00 PM' },
                    { day: 'Sunday',          hours: 'Closed' },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between items-center">
                      <span className="text-white/80">{day}</span>
                      <span className={`tabular-nums ${hours === 'Closed' ? 'text-white/60' : ''}`}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response promise */}
              <div className="py-10">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 flex items-center justify-center border border-white/10 flex-shrink-0">
                    <Clock size={13} className="text-forge-ember" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-lg mb-2">Reply within 48 hours</h2>
                    <p className="text-white/70 leading-relaxed">
                      We review every brief carefully and respond with a scoped direction and next steps within 48 hours.
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="py-10">
                <h2 className="display mb-4 text-3xl">Based in</h2>
                <p className="text-lg text-white/80">Delhi, India</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <Faq />
    </div>
  )
}

export default Contact
