'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useState } from 'react';

const navigation = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'about', label: 'About', href: '/about-me' },
  { key: 'focus', label: 'Focus', href: '/focus' },
  { key: 'experience', label: 'Experience', href: '/experience' },
  { key: 'work', label: 'Work', href: '/work' },
  { key: 'contact', label: 'Contact', href: '/contact-me' },
] as const;

type SiteSection = (typeof navigation)[number]['key'];

export function SiteChrome({ active, children }: { active: SiteSection; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="site-menu">
          <button className="site-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span>Menu</span><span className="site-menu-icon" aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
          <nav id="primary-navigation" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary">
            {navigation.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`${item.key === 'contact' ? 'nav-cta' : ''}${active === item.key ? ' nav-active' : ''}`.trim()}
                aria-current={active === item.key ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer site-footer-shared wrap">
        <span className="site-footer-name">Abhay Jain</span>
        <nav className="site-footer-nav" aria-label="Footer">
          {navigation.filter((item) => item.key !== 'home').map((item) => (
            <Link key={item.key} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <span>© {new Date().getFullYear()} Abhay Jain</span>
      </footer>
    </div>
  );
}
