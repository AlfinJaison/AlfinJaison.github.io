import React from 'react';
import { Badge, GlowCard, Reveal, Section } from '../design-system/components';
import { experience } from '../data/profile';

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I’ve built things"
      intro="From building-management dashboards in Dubai to trading tools at HSBC."
    >
      <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <li key={job.company + job.role} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-night-950 bg-gradient-to-br from-aurora-teal to-aurora-violet shadow-[0_0_12px_rgba(45,212,191,0.7)] sm:-left-[47px]"
            />
            <Reveal delay={i * 60}>
              <GlowCard as="article" className="p-6 sm:p-8">
                <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-xl font-bold text-ink-50">
                    {job.role} <span className="text-aurora-teal">· {job.company}</span>
                  </h3>
                  <p className="font-mono text-xs text-ink-400">
                    {job.period} · {job.location}
                  </p>
                </header>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-200 sm:text-[15px]">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-aurora-sky" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </GlowCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
