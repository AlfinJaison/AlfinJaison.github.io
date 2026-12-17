import React from 'react';
import { Button, GlowCard, Reveal } from '../design-system/components';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../design-system/icons';
import { profile } from '../data/profile';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-content px-5 pb-16 pt-10 sm:px-8 sm:pb-24">
      <Reveal>
        <GlowCard className="overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-3/4 rounded-full bg-aurora-teal/20 blur-3xl"
          />
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-aurora-teal">Contact</p>
          <h2 id="contact-title" className="mx-auto mt-3 max-w-xl font-display text-3xl font-bold text-ink-50 sm:text-5xl">
            Let’s build something <span className="text-aurora">reliable</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-ink-400">
            Open to conversations about backend, platform and AI engineering roles. The fastest way to reach me is email or LinkedIn.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={profile.links.email}>
              <MailIcon /> Email me
            </Button>
            <Button href={profile.links.linkedin} variant="ghost" external>
              <LinkedInIcon /> LinkedIn
            </Button>
            <Button href={profile.links.github} variant="ghost" external>
              <GitHubIcon /> GitHub
            </Button>
            <Button href={profile.links.cv} variant="ghost" external>
              <FileIcon /> Résumé
            </Button>
          </div>
        </GlowCard>
      </Reveal>

      <footer className="mt-12 flex flex-col items-center justify-between gap-2 text-xs text-ink-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with React & Tailwind CSS · Aurora design system</p>
      </footer>
    </section>
  );
}
