import React, { useRef, useState } from 'react';
import { Badge, GlowCard, Reveal, Section } from '../design-system/components';
import { useInView } from '../design-system/hooks';
import { ArrowUpRight, PlayIcon } from '../design-system/icons';
import { archiveProjects, featuredProjects } from '../data/profile';

function ProjectLinks({ links }) {
  if (!links.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-4">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-sm font-medium text-aurora-sky transition-colors hover:text-ink-50"
        >
          {l.label}
          <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
    </div>
  );
}

/* The 3 MB demo GIF only starts downloading once the card is near the viewport. */
function LazyImage({ src, alt }) {
  const [ref, inView] = useInView({ rootMargin: '300px 0px' });
  const [loaded, setLoaded] = useState(false);
  return (
    <div ref={ref} className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-night-800">
      {inView && (
        <img
          src={src}
          alt={alt}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover object-top transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {!loaded && <div className="absolute inset-0 animate-pulse bg-white/[0.03]" aria-hidden="true" />}
    </div>
  );
}

/* Video isn't attached until the user asks for it: zero bytes on page load. */
function ClickToPlayVideo({ src, title }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  if (playing) {
    return (
      <video
        ref={videoRef}
        className="aspect-video w-full rounded-xl border border-white/10 bg-black"
        src={src}
        controls
        autoPlay
        muted
        playsInline
        preload="metadata"
      >
        Your browser does not support embedded video.
      </video>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-night-800 via-night-900 to-night-700"
      aria-label={`Play demo video: ${title}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(45,212,191,0.18),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(167,139,250,0.18),transparent_55%)]"
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-ink-50 backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/20">
        <PlayIcon width={22} height={22} />
      </span>
      <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-widest text-ink-400">
        Watch demo
      </span>
    </button>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      intro="Recent backend and AI projects first, then earlier product work with demo videos."
    >
      <div className="grid gap-6">
        {featuredProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <GlowCard as="article" className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-aurora-violet">{p.kicker}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink-50 sm:text-3xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-200 sm:text-[15px]">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-400">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-aurora-teal" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
                <ProjectLinks links={p.links} />
              </div>
              {p.media ? (
                <LazyImage src={p.media.src} alt={p.media.alt} />
              ) : (
                <pre
                  aria-label="Example request"
                  className="overflow-x-auto rounded-xl border border-white/10 bg-night-950/80 p-5 font-mono text-[12px] leading-relaxed text-ink-200"
                >
                  <code>
                    <span className="text-aurora-teal">POST</span> /api/v1/transactions/evaluate{'\n'}
                    {'{\n'}
                    {'  '}<span className="text-aurora-sky">"transactionId"</span>: <span className="text-aurora-pink">"TXN-123"</span>,{'\n'}
                    {'  '}<span className="text-aurora-sky">"amount"</span>: <span className="text-aurora-violet">60000</span>,{'\n'}
                    {'  '}<span className="text-aurora-sky">"currency"</span>: <span className="text-aurora-pink">"INR"</span>,{'\n'}
                    {'  '}<span className="text-aurora-sky">"sender_iban"</span>: <span className="text-aurora-pink">"IN1234567890"</span>{'\n'}
                    {'}\n\n'}
                    <span className="text-ink-500">{'// → 200 { riskScore: 30, ... }'}</span>
                  </code>
                </pre>
              )}
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <h3 className="mb-6 mt-16 font-mono text-xs uppercase tracking-[0.25em] text-ink-400">Earlier work</h3>
      <div className="grid gap-6 md:grid-cols-2">
        {archiveProjects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 80}>
            <GlowCard as="article" className="flex h-full flex-col p-5 sm:p-6">
              <ClickToPlayVideo src={p.video} title={p.title} />
              <h4 className="mt-5 font-display text-xl font-bold text-ink-50">{p.title}</h4>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-200">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              <ProjectLinks links={p.links} />
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
