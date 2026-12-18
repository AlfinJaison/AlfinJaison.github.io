import React, { Suspense, lazy, useEffect } from 'react';
import { AuroraBackground } from './design-system/components';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import { markReady } from './boot';

// Sections under the hero load as a separate chunk, right after the hero is on screen.
const BelowFold = lazy(() => import(/* webpackChunkName: "below-fold" */ './sections/BelowFold'));

export default function App() {
  useEffect(() => markReady('app'), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink-50 focus:px-4 focus:py-2 focus:text-night-950"
      >
        Skip to content
      </a>
      <AuroraBackground />
      <Nav />
      <main id="main">
        <Hero />
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <BelowFold />
        </Suspense>
      </main>
    </>
  );
}
