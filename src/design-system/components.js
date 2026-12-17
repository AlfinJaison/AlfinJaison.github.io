import React, { useCallback, useRef } from 'react';
import { useInView, useReducedMotion } from './hooks';

const cx = (...c) => c.filter(Boolean).join(' ');

/* ---------- AuroraBackground ----------
   Fixed, GPU-only (transform/opacity) light bands behind the page.
   Animation pauses when the user prefers reduced motion. */
export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night-950">
      <div className="absolute -left-[20%] -top-[30%] h-[70vh] w-[70vw] rounded-full bg-aurora-teal/20 blur-[120px] will-change-transform motion-safe:animate-aurora-drift" />
      <div className="absolute -right-[15%] top-[10%] h-[60vh] w-[55vw] rounded-full bg-aurora-violet/20 blur-[120px] will-change-transform motion-safe:animate-aurora-drift-slow" />
      <div className="absolute bottom-[-30%] left-[20%] h-[60vh] w-[60vw] rounded-full bg-aurora-sky/10 blur-[140px] will-change-transform motion-safe:animate-aurora-drift" />
      {/* fine grid for depth */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at top, black 20%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at top, black 20%, transparent 70%)',
        }}
      />
    </div>
  );
}

/* ---------- GlassCard ---------- */
export function GlassCard({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cx('glass rounded-2xl', className)} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- GlowCard ----------
   Glass card with a spotlight that follows the pointer.
   - pointer events are coalesced into one style write per animation frame
   - CSS variables only, so React never re-renders on move
   - disabled for touch input and for reduced-motion users */
export function GlowCard({ as: Tag = 'div', className, children, ...rest }) {
  const ref = useRef(null);
  const frame = useRef(0);
  const reduced = useReducedMotion();

  const onPointerMove = useCallback(
    (e) => {
      if (reduced || e.pointerType === 'touch') return;
      const el = ref.current;
      if (!el) return;
      const { clientX, clientY } = e;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--glow-x', `${clientX - r.left}px`);
        el.style.setProperty('--glow-y', `${clientY - r.top}px`);
        el.style.setProperty('--glow-opacity', '1');
      });
    },
    [reduced]
  );

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty('--glow-opacity', '0');
  }, []);

  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cx(
        'glow-card glass rounded-2xl transition-transform duration-500 ease-aurora motion-safe:hover:-translate-y-1',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Reveal ----------
   Fades content up the first time it enters the viewport. */
export function Reveal({ as: Tag = 'div', delay = 0, className, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={cx('reveal', inView && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Button ---------- */
const buttonVariants = {
  primary:
    'bg-gradient-to-r from-aurora-teal to-aurora-sky text-night-950 shadow-[0_0_24px_rgba(45,212,191,0.35)] hover:shadow-[0_0_36px_rgba(56,189,248,0.5)]',
  ghost: 'glass text-ink-50 hover:border-white/25 hover:bg-white/[0.08]',
};

export function Button({ href, variant = 'primary', className, children, external, ...rest }) {
  const classes = cx(
    'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-aurora motion-safe:hover:-translate-y-0.5',
    buttonVariants[variant],
    className
  );
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={classes} {...ext} {...rest}>
      {children}
    </a>
  );
}

/* ---------- Badge / Chip ---------- */
export function Badge({ children, className }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] tracking-wide text-ink-200',
        className
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Section ---------- */
export function Section({ id, eyebrow, title, intro, children, className }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx('mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-28', className)}>
      <Reveal className="mb-12 max-w-2xl">
        {eyebrow && (
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-aurora-teal">{eyebrow}</p>
        )}
        <h2 id={`${id}-title`} className="font-display text-3xl font-bold tracking-wide text-ink-50 sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-ink-400 sm:text-lg">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
