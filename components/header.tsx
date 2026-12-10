'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

export function Header() {
  const { data: session } = useSession() || {};
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Operations' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/blog', label: 'Intel' },
    { href: '/contact', label: 'Contact' },
    { href: '/live-consultation', label: 'Talk with Astra', highlight: true },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        width: '100%',
        background: scrolled
          ? 'rgba(5, 5, 7, 0.95)'
          : 'rgba(5, 5, 7, 0.7)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0, 229, 255, 0.12)',
        transition: 'background 0.3s ease',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
            <div style={{ position: 'relative', width: 120, height: 36 }}>
              <Image
                src="/logo.webp"
                alt="JaxonGlobal Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ alignItems: 'center', gap: '0.25rem' }} className="hidden lg:flex">
            {navLinks.map((link) => (
              link.highlight ? (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.4rem 1rem',
                    background: 'var(--cyan)',
                    color: 'var(--apex-black)',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
                    transition: 'background 0.2s, box-shadow 0.2s',
                    marginLeft: '0.5rem',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px var(--cyan-glow)';
                    (e.currentTarget as HTMLElement).style.background = '#0ff';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                    (e.currentTarget as HTMLElement).style.background = 'var(--cyan)';
                  }}
                >
                  {link.label}
                  <ChevronRight size={12} />
                </Link>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    padding: '0.4rem 0.75rem',
                    fontFamily: "'Barlow', sans-serif",
                    fontWeight: 500,
                    fontSize: '0.85rem',
                    letterSpacing: '0.04em',
                    color: 'rgba(240,242,245,0.7)',
                    textDecoration: 'none',
                    textTransform: 'uppercase',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--cyan)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(240,242,245,0.7)'}
                >
                  {link.label}
                </Link>
              )
            ))}

            {session && (session.user as any)?.role === 'admin' && (
              <Link
                href="/admin"
                style={{
                  padding: '0.4rem 0.75rem',
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  color: 'var(--gold)',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(212,148,26,0.3)',
                  marginLeft: '0.5rem',
                }}
              >
                Admin
              </Link>
            )}

            {session ? (
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                style={{
                  padding: '0.4rem 1rem',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(240,242,245,0.6)',
                  background: 'transparent',
                  border: '1px solid rgba(240,242,245,0.15)',
                  cursor: 'pointer',
                  marginLeft: '0.5rem',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
              >
                Sign Out
              </button>
            ) : null}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden"
            style={{
              padding: '0.5rem',
              background: 'transparent',
              border: '1px solid rgba(0,229,255,0.2)',
              cursor: 'pointer',
              color: 'var(--cyan)',
            }}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav
            style={{
              paddingBottom: '1.5rem',
              borderTop: '1px solid rgba(0,229,255,0.1)',
            }}
            className="lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '0.75rem 0.5rem',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: link.highlight ? 'var(--cyan)' : 'rgba(240,242,245,0.75)',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(0,229,255,0.06)',
                  transition: 'color 0.2s',
                }}
              >
                {link.label}
              </Link>
            ))}
            {session ? (
              <button
                onClick={() => { setMobileMenuOpen(false); signOut({ callbackUrl: '/' }); }}
                style={{
                  marginTop: '0.75rem',
                  width: '100%',
                  padding: '0.75rem',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(240,242,245,0.5)',
                  background: 'transparent',
                  border: '1px solid rgba(240,242,245,0.1)',
                  cursor: 'pointer',
                }}
              >
                Sign Out
              </button>
            ) : null}
          </nav>
        )}
      </div>
    </header>
  );
}
