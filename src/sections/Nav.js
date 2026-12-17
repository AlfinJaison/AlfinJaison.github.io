import React, { useEffect, useState } from 'react';
import { useActiveSection } from '../design-system/hooks';
import { CloseIcon, MenuIcon } from '../design-system/icons';
import { profile } from '../data/profile';

export const NAV_ITEMS = [
  { id: 'top', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
const IDS = NAV_ITEMS.map((n) => n.id);

export default function Nav() {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary"
        className="glass-strong mx-auto flex max-w-content items-center justify-between rounded-full px-4 py-2.5 sm:px-6"
      >
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-wider text-ink-50">
          <img src={`${process.env.PUBLIC_URL}/portfolio-icon.svg`} alt="" width="22" height="22" />
          {profile.name}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300 ${
                    isActive ? 'bg-white/10 text-ink-50' : 'text-ink-400 hover:text-ink-50'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={profile.links.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border border-aurora-teal/40 px-4 py-1.5 text-sm font-medium text-aurora-teal transition-colors hover:bg-aurora-teal/10 md:inline-block"
        >
          Résumé
        </a>

        <button
          type="button"
          className="rounded-full p-1.5 text-ink-50 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="glass-strong mx-auto mt-2 max-w-content rounded-3xl p-3 md:hidden">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 text-base ${
                    active === item.id ? 'bg-white/10 text-ink-50' : 'text-ink-200'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl px-4 py-3 text-base text-aurora-teal"
              >
                Résumé ↗
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
