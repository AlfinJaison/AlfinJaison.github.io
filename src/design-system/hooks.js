import { useEffect, useRef, useState } from 'react';

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

/** Tracks the user's prefers-reduced-motion setting, live. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.(REDUCED_QUERY).matches
  );

  useEffect(() => {
    const mql = window.matchMedia?.(REDUCED_QUERY);
    if (!mql) return undefined;
    const onChange = (e) => setReduced(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/* ---------- Shared IntersectionObserver ----------
   One observer per options-key instead of one per element keeps scroll
   effects cheap no matter how many Reveal / scroll-spy nodes are on the page. */
const observers = new Map();

function getObserver(key, options) {
  if (observers.has(key)) return observers.get(key);
  const callbacks = new WeakMap();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => callbacks.get(entry.target)?.(entry));
  }, options);
  const api = {
    observe(el, cb) {
      callbacks.set(el, cb);
      observer.observe(el);
    },
    unobserve(el) {
      callbacks.delete(el);
      observer.unobserve(el);
    },
  };
  observers.set(key, api);
  return api;
}

/**
 * Returns [ref, inView]. With `once`, stops observing after the first hit,
 * so revealed content never re-animates or costs anything afterwards.
 */
export function useInView({ rootMargin = '0px 0px -10% 0px', threshold = 0.15, once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const key = `${rootMargin}|${threshold}`;
    const obs = getObserver(key, { rootMargin, threshold });
    obs.observe(el, (entry) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) obs.unobserve(el);
      } else if (!once) {
        setInView(false);
      }
    });
    return () => obs.unobserve(el);
  }, [rootMargin, threshold, once]);

  return [ref, inView];
}

/** Scroll-spy: id of the section currently crossing the middle band of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    // Sections below the hero are code-split, so they can appear after this runs.
    const watched = new Set();
    const scan = () => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !watched.has(el)) {
          watched.add(el);
          observer.observe(el);
        }
      });
      return watched.size === ids.length;
    };
    let mutations;
    if (!scan() && typeof MutationObserver !== 'undefined') {
      mutations = new MutationObserver(() => scan() && mutations.disconnect());
      mutations.observe(document.body, { childList: true, subtree: true });
    }
    return () => {
      observer.disconnect();
      mutations?.disconnect();
    };
  }, [ids]);

  return active;
}
