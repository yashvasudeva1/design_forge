import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/forgeData';
import { Reveal } from './Reveal';

/**
 * A quiet, five-step account of how a project runs. Replaces the interactive
 * "scroll morph" deck on the home page: the same steps, without the mock UI.
 */
export const ProcessSteps: React.FC<{ onStartProject: () => void }> = ({ onStartProject }) => (
  <section
    aria-labelledby="process-title"
    className="pt-16 lg:pt-24 pb-16 lg:pb-24 border-t border-[var(--border)]"
  >
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <Reveal>
        <div className="mb-12 lg:mb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d]">
              How we work
            </p>
            <h2
              id="process-title"
              className="mt-2 font-display text-[clamp(36px,4.6vw,68px)] leading-[0.95] tracking-[-0.03em] text-[var(--foreground)]"
            >
              From brief to brand,{' '}
              <span className="font-editorial italic font-normal text-[#901a1d]">in five steps.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[17px] leading-[1.6] text-[var(--muted-foreground)]">
            Every project follows the same path, so you always know what happens next and what
            you get at the end.
          </p>
        </div>
      </Reveal>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-[var(--border)]">
        {PROCESS_STEPS.map((step, idx) => (
          <li
            key={step.num}
            className="pt-7 pb-8 lg:px-6 lg:first:pl-0 border-b lg:border-b-0 border-[var(--border)] lg:[&:not(:last-child)]:border-r"
          >
            <Reveal delay={idx * 70}>
              <span className="block font-editorial italic text-[#901a1d] text-[28px] leading-none">
                {step.num}
              </span>
              <h3 className="mt-5 font-display text-[24px] tracking-[-0.02em] text-[var(--foreground)]">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[var(--muted-foreground)]">
                {step.desc}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <button
          type="button"
          onClick={onStartProject}
          className="inline-flex items-center gap-2 rounded-full bg-[#901a1d] px-6 py-3 text-[14px] font-semibold text-white hover:bg-black dark:hover:bg-white dark:hover:text-black transition-colors"
        >
          Start a project
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
);
