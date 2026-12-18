import React, { useEffect } from 'react';
import Experience from './Experience';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';
import { markReady } from '../boot';

/* Everything under the hero, shipped as its own JS chunk so the hero paints first. */
export default function BelowFold() {
  useEffect(() => markReady('below-fold'), []);

  // A deep link like /#projects arrived before these sections existed: jump there now.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return undefined;
    // Instant, on the next frame: a smooth scroll here gets cancelled while layout settles.
    const frame = requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}
