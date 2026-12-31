import React, { useState } from 'react';
import {
  FORGE_PROJECTS,
  CONTACT_INFO,
  FORGE_SERVICES,
  ForgeProject,
  STUDIO_VALUES,
} from '../data/forgeData';
import { validateProjectBrief } from '../utils/archiveLogic';
import { WorkGrid } from './WorkGrid';
import { FaqSection } from './FaqSection';
import { PageRoute } from './TroveFooter';
import { ForgeMark } from './Navbar';
import { Reveal } from './Reveal';
import { ArrowUpRight, CheckCircle2, Plus } from 'lucide-react';

/* ============================================================================
 * ABOUT PAGE (/about)
 * Updraft Tactile Editorial Layout + Uploaded Studio Portrait
 * ========================================================================== */
export const AboutPage: React.FC<{
  onStartProject: (service?: string) => void;
  onNavigate: (page: PageRoute) => void;
}> = ({ onStartProject }) => {
  return (
    <div className="pb-16">
      {/* ABOUT HERO */}
      <section className="pt-10 pb-12 sm:pt-14 lg:pb-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d] mb-3">
              The Studio · Delhi, India
            </p>
            <h1 className="font-display text-[clamp(48px,7.8vw,116px)] leading-[0.92] tracking-[-0.035em] text-[var(--foreground)] max-w-[1200px]">
              Where Fire{' '}
              <span className="">
                Meets Precision.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 lg:mt-10 pt-8 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <p className="lg:col-span-8 max-w-[720px] text-[18px] sm:text-[21px] leading-[1.52] text-[var(--muted-foreground)]">
                <span className="text-[var(--foreground)] font-semibold">
                  An independent design studio in Delhi.
                </span>{' '}
                We make logos, brand identities, print and digital work for businesses that care how they look, and we build every piece from scratch.
              </p>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onStartProject()}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#901a1d] pl-6 pr-2 py-2 text-[14px] font-nav font-semibold text-white hover:bg-[#141413] transition-colors cursor-pointer"
                >
                  <span>Start a project</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141413] text-white group-hover:bg-white group-hover:text-[#141413] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR STORY + UPLOADED STUDIO PORTRAIT + METRICS */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 6 Columns: Our Story Card + 4-Metric Strip */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-none border border-[var(--border)] updraft-card-surface p-7 sm:p-10">
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d]">
                Our Story
              </p>

              <h2 className="mt-4 font-display text-[clamp(32px,4vw,54px)] leading-[0.98] tracking-[-0.03em] text-[var(--foreground)]">
                Crafting excellence{' '}
                <span className="">
                  since day one.
                </span>
              </h2>

              <div className="mt-6 space-y-4 text-[16px] leading-[1.65] text-[var(--muted-foreground)]">
                <p>
                  Founded with a single belief - that{' '}
                  <span className="updraft-marker text-[var(--foreground)] font-medium">
                    great design is forged, not found
                  </span>{' '}
                  - Design Forge has grown into a trusted creative studio serving ambitious brands across industries.
                </p>
                <p>
                  We don’t use templates or shortcuts. Each brand identity, logo and campaign is made from scratch, through research, iteration and close attention to detail.
                </p>
                <p className="text-[var(--foreground)] font-medium">
                  Graphic design, brand strategy, typography and digital design sit under one roof, so everything we make for you looks like it belongs together.
                </p>
              </div>
            </div>

            {/* 4-Metric Scoreboard in Updraft Rounded Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { value: '6+', label: 'Years Active' },
                { value: '150+', label: 'Projects' },
                { value: '95%', label: 'Retention' },
                { value: '6', label: 'Disciplines' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-none border border-[var(--border)] bg-[var(--panel)] p-5 text-center"
                >
                  <div className="font-display text-3xl text-[#901a1d] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 6 Columns: Uploaded Design Forge Studio Picture */}
          <div className="lg:col-span-6">
            <figure className="rounded-none overflow-hidden border border-[var(--border)] bg-[#0a0a0a]">
              <div className="relative overflow-hidden">
                <img
                  src="/assets/aistudio/chatgpt_image_8bcc7940.png"
                  alt="Design Forge Studio - Crafting Brand Identities"
                  className="w-full h-auto object-cover block"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#0f0f0e] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
                <span className="inline-flex items-center gap-2">
                  <ForgeMark className="w-4 h-4" />
                  <span>Design Forge Studio · Delhi, India</span>
                </span>
                <span className="text-[#e15b5e] font-semibold">
                  Forging Ideas Into Reality
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* OUR VALUES: WHAT DRIVES US (01 Mission, 02 Philosophy, 03 Approach, 04 Commitment) */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--border)] pt-12">
            <div>
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d]">
                Our Values
              </p>
              <h2 className="mt-3 font-display text-[clamp(36px,4.8vw,72px)] leading-[0.95] tracking-[-0.03em] text-[var(--foreground)]">
                What{' '}
                <span className="">
                  drives
                </span>{' '}
                us.
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
              04 Founding Principles
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STUDIO_VALUES.map((v, idx) => (
              <Reveal key={v.num} delay={idx * 80}>
                <div className="h-full rounded-none border border-[var(--border)] updraft-card-surface p-8 sm:p-10 flex flex-col justify-between forge-hover-lift hover:border-[#901a1d]/60">
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#901a1d] font-semibold">
                      DF · {v.num}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                      Principle {v.num}
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-display text-3xl text-[var(--foreground)]">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
 * SERVICES PAGE (/services)
 * Updraft's "The Forecast Board" -> "The Forge Board: One Studio, Six Disciplines"
 * ========================================================================== */
export const ServicesPage: React.FC<{
  onStartProject: (service?: string) => void;
  onNavigate: (page: PageRoute) => void;
}> = ({ onStartProject, onNavigate }) => {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  return (
    <div className="pb-20">
      {/* SERVICES HERO */}
      <section className="pt-10 pb-12 sm:pt-14 lg:pb-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d] mb-3">
              One Studio, Six Disciplines
            </p>
            <h1 className="font-display text-[clamp(46px,7.5vw,112px)] leading-[0.92] tracking-[-0.035em] text-[var(--foreground)] max-w-[1240px]">
              One studio,{' '}
              <span className="">
                six disciplines.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-8 lg:mt-10 pt-8 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <p className="lg:col-span-8 max-w-[700px] text-[18px] sm:text-[21px] leading-[1.52] text-[var(--muted-foreground)]">
                <span className="text-[var(--foreground)] font-semibold">
                  Every discipline is delivered with the same commitment:
                </span>{' '}
                original thinking, meticulous vector craft, and designs built to perform across physical and digital mediums.
              </p>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="inline-flex items-center gap-2 rounded-none border border-[var(--border-strong)] bg-[var(--panel)] px-5 py-3 text-[13px] font-nav font-semibold text-[var(--foreground)] hover:border-[#901a1d] hover:text-[#901a1d] transition-colors cursor-pointer"
                >
                  <span>Inspect all completed works</span>
                  <ArrowUpRight className="w-4 h-4 text-[#901a1d]" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6-TILE UPDRAFT FORGE BOARD (3x2 Grid of Equal-Height Rounded-3xl Contour Cards) */}
      <section className="py-6 lg:py-10">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {FORGE_SERVICES.map((service, idx) => {
              const isExpanded = expandedSlug === service.slug;
              return (
                <Reveal key={service.num} delay={idx * 70} className="h-full">
                  <article id={service.slug} className="scroll-mt-24 group h-full rounded-none border border-[var(--border)] updraft-card-surface p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#901a1d]/60">
                    {/* Card Top Content */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border)] font-mono text-[11px] uppercase tracking-[0.12em]">
                        <span className="text-[#901a1d] font-semibold">
                          DF {service.num} · {service.title}
                        </span>
                        <span className="text-[var(--muted-foreground)] tabular-nums">
                          {service.timeline}
                        </span>
                      </div>

                      {/* Fixed-Height Stage: Toggles Between Studio Instrument & Deliverables List */}
                      {isExpanded ? (
                        <div className="h-44 w-full rounded-none border border-[#901a1d]/35 bg-[var(--shell)] p-4 flex flex-col justify-between">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#901a1d] pb-2 border-b border-[var(--border)]">
                            <span className="font-semibold">Included Deliverables</span>
                            <span>{service.timeline}</span>
                          </div>
                          <div className="space-y-1.5 my-auto">
                            {service.deliverables.map((item, dIdx) => (
                              <div
                                key={item}
                                className="flex items-center justify-between text-[13px] text-[var(--foreground)]"
                              >
                                <span className="font-medium truncate pr-2">{item}</span>
                                <span className="font-mono text-[10px] text-[#901a1d] font-semibold shrink-0">
                                  0{dIdx + 1}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="h-[160px] flex items-end border-b border-[var(--border)] pb-4">
                          <span className="font-display text-[64px] leading-none tracking-[-0.04em] text-[#901a1d]">
                            {service.num}
                          </span>
                        </div>
                      )}

                      {/* Title & Uniform-Height Description */}
                      <div className="mt-6 flex-1 flex flex-col">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#901a1d]">
                          {service.tagline}
                        </div>
                        <h2 className="mt-1 font-display text-[28px] sm:text-[32px] leading-[1.04] tracking-[-0.025em] text-[var(--foreground)]">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-[15px] leading-[1.6] text-[var(--muted-foreground)] min-h-[96px]">
                          {service.desc}
                        </p>
                      </div>
                    </div>

                    {/* Equal-Height Footer */}
                    <div className="mt-6 pt-4 border-t border-[var(--border)]">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSlug(isExpanded ? null : service.slug)
                        }
                        aria-expanded={isExpanded}
                        className="w-full flex items-center justify-between text-left font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--foreground)] hover:text-[#901a1d] transition-colors py-1 cursor-pointer"
                      >
                        <span>
                          {isExpanded ? '- Hide deliverables' : '+ Deliverables & specs'}
                        </span>
                        <Plus
                          className={`w-4 h-4 text-[#901a1d] transition-transform duration-200 ${
                            isExpanded ? 'rotate-45' : ''
                          }`}
                        />
                      </button>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onStartProject(service.title)}
                          className="w-full inline-flex items-center justify-between rounded-full bg-[#141413] dark:bg-white pl-5 pr-2 py-2 text-[13px] font-nav font-semibold text-white dark:text-[#141413] hover:bg-[#901a1d] dark:hover:bg-[#901a1d] dark:hover:text-white transition-colors cursor-pointer"
                        >
                          <span>Commission {service.title}</span>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#901a1d] text-white">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
 * PORTFOLIO PAGE (/portfolio)
 * Interactive Parting Wall of all 25 projects
 * ========================================================================== */
export const PortfolioPage: React.FC<{
  onSelectProject: (project: ForgeProject) => void;
  onStartProject: (service?: string) => void;
  onOpenCaseStudy: (slug: string) => void;
}> = ({ onSelectProject, onOpenCaseStudy }) => (
  <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24 pb-20 lg:pb-28">
    <h1 className="font-display text-[clamp(38px,5.6vw,88px)] leading-[1.03] tracking-[-0.035em] text-[var(--foreground)]">
      Portfolio
    </h1>
    <p className="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-[var(--muted-foreground)]">
      {FORGE_PROJECTS.length} logo, branding, print and digital projects for clients in Delhi and beyond.
    </p>
    <div className="mt-12 border-t border-[var(--border)] pt-10">
      <WorkGrid
        projects={FORGE_PROJECTS}
        onSelectProject={onSelectProject}
        onOpenCaseStudy={onOpenCaseStudy}
      />
    </div>
  </div>
);

/* ============================================================================
 * CONTACT PAGE (/contact)
 * Updraft Rounded-3xl Studio Intake Form + Interactive "Ask Us Anything" DM Inbox
 * ========================================================================== */
export const ContactPage: React.FC<{
  initialService?: string;
}> = ({ initialService = 'Logo Design' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<'name' | 'email' | 'service' | 'message', string>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateProjectBrief({ name, email, service, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch('https://formspree.io/f/mgozjwpg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          company: company || 'Not specified',
          service,
          message,
          _subject: `New Design Forge Intake: ${service} from ${name}`,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || 'Formspree submission failed');
      }
    } catch {
      setSubmitError(
        'Unable to send message right now. Please email us directly at designforge250@gmail.com or WhatsApp +91 93183 78900.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-16">
      {/* CONTACT HERO */}
      <section className="pt-10 pb-12 sm:pt-14 lg:pb-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d] mb-3">
              Direct Studio Intake · Delhi &amp; Worldwide
            </p>
            <h1 className="font-display text-[clamp(48px,7.8vw,116px)] leading-[0.92] tracking-[-0.035em] text-[var(--foreground)] max-w-[1200px]">
              Let’s forge{' '}
              <span className="">
                your brand.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 lg:mt-10 pt-8 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <p className="lg:col-span-8 max-w-[680px] text-[18px] sm:text-[21px] leading-[1.52] text-[var(--muted-foreground)]">
                Have a project in mind? Share your brief below and our Delhi studio team will respond within 24-48 hours with a tailored scope and timeline.
              </p>
              <div className="lg:col-span-4 flex lg:justify-end">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#901a1d]">
                  {CONTACT_INFO.email}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12-COLUMN SPLIT: PROJECT BRIEF FORM (LEFT 7) + DIRECT STUDIO LINES (RIGHT 5) */}
      <section className="py-8 lg:py-12">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left 7 Columns: Validated Project Brief Form in Rounded-3xl Contour Card */}
          <div className="lg:col-span-7 rounded-none border border-[var(--border)] updraft-card-surface p-7 sm:p-10">
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d]">
              Commission Intake
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[var(--foreground)]">
              Tell us what you’re building.
            </h2>

            {submitted ? (
              <div className="mt-8 rounded-none border border-[#901a1d] bg-[var(--secondary)] p-8">
                <div className="flex items-center gap-3 text-[#901a1d]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-display text-2xl text-[var(--foreground)]">
                    Message Sent! We’ll get back to you within 24-48 hours.
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  Thank you, <span className="text-[var(--foreground)] font-medium">{name}</span>. Your{' '}
                  <span className="text-[var(--foreground)] font-medium">{service}</span> brief has been logged for our Delhi studio team ({CONTACT_INFO.email}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setCompany('');
                    setMessage('');
                  }}
                  className="mt-6 rounded-none bg-[#901a1d] text-white font-nav font-semibold text-[13px] px-6 py-3 cursor-pointer"
                >
                  Submit Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="mt-1.5 w-full rounded-none border border-[var(--border)] bg-[var(--shell)] px-4 py-3 text-base sm:text-sm text-[var(--foreground)] focus:border-[#901a1d] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 font-mono text-[11px] text-[#901a1d]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@company.com"
                      className="mt-1.5 w-full rounded-none border border-[var(--border)] bg-[var(--shell)] px-4 py-3 text-base sm:text-sm text-[var(--foreground)] focus:border-[#901a1d] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 font-mono text-[11px] text-[#901a1d]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                    >
                      Company / Brand Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your Company Ltd."
                      className="mt-1.5 w-full rounded-none border border-[var(--border)] bg-[var(--shell)] px-4 py-3 text-base sm:text-sm text-[var(--foreground)] focus:border-[#901a1d] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                    >
                      Discipline *
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-none border border-[var(--border)] bg-[var(--shell)] px-4 py-3 text-base sm:text-sm text-[var(--foreground)] focus:border-[#901a1d] focus:outline-none"
                    >
                      {FORGE_SERVICES.map((s) => (
                        <option key={s.num} value={s.title}>
                          {s.num}. {s.title} ({s.timeline})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project, goals, timeline, and budget..."
                    className="mt-1.5 w-full rounded-none border border-[var(--border)] bg-[var(--shell)] p-4 text-base sm:text-sm text-[var(--foreground)] focus:border-[#901a1d] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 font-mono text-[11px] text-[#901a1d]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group w-full inline-flex items-center justify-between rounded-full bg-[#901a1d] pl-6 pr-2 py-2.5 text-[14px] font-nav font-semibold text-white hover:bg-[#141413] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>{submitting ? 'Transmitting to Studio...' : 'Send Message'}</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141413] text-white group-hover:bg-white group-hover:text-[#141413] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
                {submitError && (
                  <p className="mt-2 font-mono text-[12px] text-[#901a1d] text-center leading-relaxed">
                    {submitError}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Right 5 Columns: Direct Contact, Working Hours, 24-48h Response */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-none border border-[var(--border)] updraft-card-surface p-7 sm:p-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#901a1d]">
                Direct Contact
              </h3>
              <div className="mt-4 space-y-4 text-sm">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                    Studio Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-1 inline-block font-mono text-sm text-[var(--foreground)] hover:text-[#901a1d] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                    Studio Phone
                  </span>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="mt-1 inline-block font-mono text-sm text-[var(--foreground)] hover:text-[#901a1d] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
                <div>
                  <a
                    href={CONTACT_INFO.callLink}
                    className="inline-flex items-center gap-2 rounded-none bg-[#901a1d] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-black dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    Book a 20-minute call
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-none border border-[var(--border)] updraft-card-surface p-7 sm:p-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#901a1d]">
                Working Hours
              </h3>
              <div className="mt-4 space-y-2.5 font-mono text-xs">
                {CONTACT_INFO.workingHours.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between border-b border-[var(--border)] pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="text-[var(--muted-foreground)]">{row.day}</span>
                    <span
                      className={
                        row.hours === 'Closed'
                          ? 'text-[#901a1d] font-medium'
                          : 'text-[var(--foreground)]'
                      }
                    >
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-none bg-[#901a1d] text-white p-6">
                <div className="font-display text-3xl">24-48h</div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-white/85">
                  Average Response Time
                </p>
              </div>
              <div className="rounded-none border border-[var(--border)] bg-[var(--panel)] p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                  Based In
                </div>
                <div className="mt-1 font-display text-2xl text-[var(--foreground)]">
                  Delhi, India
                </div>
                <p className="mt-1 font-mono text-[10px] text-[var(--muted-foreground)]">
                  Working Worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPDRAFT "ASK US ANYTHING" STUDIO Q&A INBOX */}
      <FaqSection />
    </div>
  );
};

/* ============================================================================
 * LEGAL PAGES (/terms & /privacy)
 * ========================================================================== */
export const LegalPage: React.FC<{
  type: 'terms' | 'privacy';
  onNavigate: (page: PageRoute) => void;
}> = ({ type, onNavigate }) => {
  const isTerms = type === 'terms';
  return (
    <section className="pt-12 pb-24">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 rounded-none border border-[var(--border)] updraft-card-surface p-8 sm:p-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#901a1d]">
            Design Forge Studio · Legal Colophon
          </span>
          <h1 className="mt-4 font-display text-[clamp(40px,5.5vw,76px)] leading-[0.94] tracking-[-0.03em] text-[var(--foreground)]">
            {isTerms ? 'Terms of Service.' : 'Privacy Policy.'}
          </h1>
          <div className="mt-8 space-y-5 text-[16px] leading-[1.65] text-[var(--muted-foreground)]">
            {isTerms ? (
              <>
                <p>
                  All design commissions undertaken by Design Forge (Delhi, India) are governed by a written project scope specifying deliverables, timeline, and revision rounds prior to commencement.
                </p>
                <p>
                  Upon final settlement, full master vector and production rights (AI, EPS, SVG, PDF, PNG) transfer to the client for the commissioned brand identity, print, or digital system.
                </p>
              </>
            ) : (
              <>
                <p>
                  Design Forge respects client confidentiality. Project briefs, contact details, and proprietary brand materials submitted via our intake forms or direct studio email ({CONTACT_INFO.email}) are used strictly to scope and deliver your commission.
                </p>
                <p>
                  We never sell or distribute client contact records to third parties.
                </p>
              </>
            )}
          </div>
          <div className="mt-10">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="rounded-none bg-[#901a1d] text-white font-nav font-semibold text-[13px] px-6 py-3 cursor-pointer"
            >
              ← Return to Home
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
