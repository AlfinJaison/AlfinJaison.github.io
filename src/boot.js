/* Hands over from the loading screen in public/index.html to the site.
   The loader stays until the app has mounted (hero and the sections below),
   the display font is ready and the page has finished loading; then two more
   frames, so the first heavy paint has happened behind it. */

const pending = new Set(['app', 'below-fold', 'fonts', 'page']);
const MAX_WAIT_MS = 6000; // never keep someone on the loader longer than this
let done = false;

function reveal() {
  if (done) return;
  done = true;
  // Hero fade-ins are held back until this class is set (see .reveal in index.css).
  document.documentElement.classList.add('app-ready');
  const loader = document.getElementById('boot-loader');
  if (!loader) return;
  loader.classList.add('is-done');
  const remove = () => loader.remove();
  loader.addEventListener('transitionend', remove, { once: true });
  setTimeout(remove, 700); // in case transitionend never fires (reduced motion, hidden tab)
}

export function markReady(step) {
  if (!pending.delete(step) || pending.size) return;
  requestAnimationFrame(() => requestAnimationFrame(reveal));
}

export function startBoot() {
  setTimeout(reveal, MAX_WAIT_MS);

  if (document.readyState === 'complete') markReady('page');
  else window.addEventListener('load', () => markReady('page'), { once: true });

  if (document.fonts?.ready) document.fonts.ready.then(() => markReady('fonts'), () => markReady('fonts'));
  else markReady('fonts');
}
