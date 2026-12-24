import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { SiteHeader } from './site-header';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Branden Morgan', template: '%s | Branden Morgan' },
  description: 'Branden Morgan — software engineer, aspiring author, and tabletop enthusiast.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="editorial">
      <body>
        <SiteHeader />
        <main className="shell">{children}</main>
        <footer className="site-footer shell">
          <span>© {new Date().getFullYear()} Branden Morgan</span>
          <Link href="/">Home</Link>
        </footer>
      </body>
    </html>
  );
}
