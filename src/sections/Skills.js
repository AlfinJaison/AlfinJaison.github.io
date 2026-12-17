import React from 'react';
import { GlassCard, GlowCard, Reveal, Section } from '../design-system/components';
import { AwardIcon, CapIcon } from '../design-system/icons';
import { awards, education, skills } from '../data/profile';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Skills & credentials">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 70}>
            <GlowCard className="h-full p-6">
              <h3 className="font-display text-lg font-bold text-ink-50">{s.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[13px] text-ink-200 transition-colors hover:border-aurora-teal/50 hover:text-ink-50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <GlassCard className="h-full p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink-50">
              <CapIcon className="text-aurora-teal" /> Education
            </h3>
            <ul className="mt-4 space-y-4">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="font-medium text-ink-50">{e.title}</p>
                  <p className="text-sm text-ink-400">
                    {e.place} · <span className="font-mono text-xs">{e.period}</span>
                  </p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
        <Reveal delay={80}>
          <GlassCard className="h-full p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink-50">
              <AwardIcon className="text-aurora-violet" /> Awards & certifications
            </h3>
            <ul className="mt-4 space-y-2.5">
              {awards.map((a) => (
                <li key={a.title} className="flex items-baseline justify-between gap-4 text-sm text-ink-200">
                  <span>{a.title}</span>
                  {a.year && <span className="font-mono text-xs text-ink-400">{a.year}</span>}
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}
