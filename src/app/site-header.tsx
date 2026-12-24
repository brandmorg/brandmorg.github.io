'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { chapters } from '../content';
import { themes } from '../themes';

type ColorMode = 'light' | 'dark';

const navigation = [
  ...chapters.map(({ slug, title }) => ({ href: `/${slug}/`, title })),
  { href: '/about/', title: 'About' }
];

function applyAppearance(theme: string, mode: ColorMode) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = mode;
}

export function SiteHeader() {
  const pathname = usePathname().replace(/\/$/, '');
  const [theme, setTheme] = useState('editorial');
  const [mode, setMode] = useState<ColorMode>('light');

  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem('theme');
      const savedTheme = themes.find(({ value }) => value === storedTheme)?.value ?? 'editorial';
      const savedMode = localStorage.getItem('color-mode') === 'dark' ? 'dark' : 'light';
      setTheme(savedTheme);
      setMode(savedMode);
      applyAppearance(savedTheme, savedMode);
    } catch {
      // The default appearance still works when browser storage is blocked.
    }
  }, []);

  function updateAppearance(nextTheme: string, nextMode: ColorMode) {
    setTheme(nextTheme);
    setMode(nextMode);
    applyAppearance(nextTheme, nextMode);
    try {
      localStorage.setItem('theme', nextTheme);
      localStorage.setItem('color-mode', nextMode);
    } catch {
      // The selected appearance still applies for this visit.
    }
  }

  const nextMode = mode === 'light' ? 'dark' : 'light';
  const toggleLabel = `Switch to ${nextMode} mode`;

  return (
    <header className="site-header shell">
      <Link className="wordmark" href="/">Branden Morgan</Link>
      <div className="header-tools">
        <nav aria-label="Main navigation">
          {navigation.map(({ href, title }) => (
            <Link key={href} href={href} aria-current={pathname === href.slice(0, -1) ? 'page' : undefined}>
              {title}
            </Link>
          ))}
        </nav>
        <label className="theme-picker">
          <span className="sr-only">Choose a theme</span>
          <select value={theme} onChange={(event) => updateAppearance(event.currentTarget.value, mode)}>
            {themes.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <button className="mode-toggle" type="button" onClick={() => updateAppearance(theme, nextMode)} aria-label={toggleLabel} title={toggleLabel}>
          <svg className="size-4" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {mode === 'light' ? (
              <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
              </>
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
