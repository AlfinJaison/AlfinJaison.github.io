import React from 'react';
import { Button, GlowCard, Reveal } from '../design-system/components';
import { ArrowDown, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../design-system/icons';
import { profile, stats } from '../data/profile';

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-content flex-col justify-center px-5 pb-16 pt-32 sm:px-8">
      <Reveal>
        <p className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-ink-200">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-aurora-teal motion-safe:animate-pulse-dot" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora-teal" />
          </span>
          {profile.status}
        </p>
      </Reveal>

      <Reveal delay={80}>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-wide text-ink-50 sm:text-7xl lg:text-8xl">
          {profile.name}
        </h1>
      </Reveal>

      <Reveal delay={160}>
        <p className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
          <span className="text-aurora motion-safe:animate-gradient-pan">{profile.role}</span>
        </p>
        <p className="mt-2 font-mono text-sm text-ink-400 sm:text-base">{profile.tagline}</p>
      </Reveal>

      <Reveal delay={240}>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">
          {profile.summary}
        </p>
      </Reveal>

      <Reveal delay={320} className="mt-9 flex flex-wrap items-center gap-3">
        <Button href="#projects">
          See my work <ArrowDown width={16} height={16} />
        </Button>
        <Button href={profile.links.cv} variant="ghost" external>
          <FileIcon /> Résumé
        </Button>
        <div className="ml-1 flex items-center gap-1">
          {[
            { href: profile.links.github, label: 'GitHub', Icon: GitHubIcon },
            { href: profile.links.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
            { href: profile.links.email, label: 'Email', Icon: MailIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="rounded-full p-2.5 text-ink-400 transition-colors hover:bg-white/5 hover:text-ink-50"
            >
              <Icon width={20} height={20} />
            </a>
          ))}
        </div>
      </Reveal>

      <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={400 + i * 80}>
            <GlowCard className="flex h-full flex-col-reverse justify-end p-5">
              <p className="mt-1 text-xs leading-snug text-ink-400 sm:text-sm">{s.label}</p>
              <p className="font-display text-2xl font-bold text-ink-50 sm:text-3xl">{s.value}</p>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
