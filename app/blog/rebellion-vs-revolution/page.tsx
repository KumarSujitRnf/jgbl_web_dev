'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function RebellionVsRevolutionPage() {
  return (
    <div style={{ background: 'var(--apex-black)', color: 'var(--text-primary)', minHeight: '100vh' }}>

      {/* ── HERO ──────────────────────────────────── */}
      <section style={{
        position: 'relative', padding: '6rem 1.5rem 4rem',
        borderBottom: '1px solid rgba(0,229,255,0.1)', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/mapuche-hero.png')`,
          backgroundSize: 'cover', backgroundPosition: 'center top',
          opacity: 0.22,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(5,5,7,0.4) 0%, rgba(5,5,7,0.97) 100%)',
        }} />
        <div style={{ position: 'relative', maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="flex justify-center mb-5">
            <span className="apex-label">// Lab Log — Doctrine</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2.5rem, 6vw, 5rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.0, marginBottom: '1rem',
            }}>
            Rebellion vs. Revolution:<br />
            <span style={{ color: 'var(--gold-bright)', textShadow: '0 0 30px var(--gold-glow)', fontSize: '0.7em' }}>
              Why The Distinction Changes Everything
            </span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem',
              marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.62rem',
              letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
              JGBL ANTIGRAVITY LAB
            </span>
            <span style={{ width: 1, height: 14, background: 'rgba(255,255,255,0.15)' }} />
            <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.62rem',
              letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
              MARCH 17, 2026
            </span>
            <span style={{ width: 1, height: 14, background: 'rgba(255,255,255,0.15)' }} />
            <span style={{
              fontFamily: "'Share Tech Mono', monospace", fontSize: '0.62rem',
              letterSpacing: '0.12em', padding: '0.15rem 0.5rem',
              border: '1px solid rgba(212,148,26,0.35)', color: 'var(--gold)',
            }}>DOCTRINE</span>
          </motion.div>
        </div>
      </section>

      {/* ── CONTENT ───────────────────────────────── */}
      <section style={{ padding: '4rem 1.5rem 6rem' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>

          {/* Article body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem',
              fontFamily: "'Barlow', sans-serif", fontSize: '1.05rem',
              color: 'var(--text-muted)', lineHeight: 1.85 }}>

            {/* Lead paragraph */}
            <p style={{ fontSize: '1.2rem', color: 'var(--text-primary)', lineHeight: 1.7,
              borderLeft: '3px solid var(--gold)', paddingLeft: '1.5rem' }}>
              Most people use the words interchangeably. That's the first mistake. Rebellion and revolution are not synonyms — they're different strategies, different scales, and they produce entirely different outcomes. Understanding the line between them is the difference between making noise and making history.
            </p>

            {/* Section header */}
            <div style={{ paddingTop: '1rem' }}>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                fontSize: '1.75rem', textTransform: 'uppercase', letterSpacing: '0.04em',
                color: 'var(--text-primary)', marginBottom: '1rem',
              }}>
                Rebellion Is An Emotion.
                <span style={{ color: 'var(--cyan)' }}> Revolution Is A System.</span>
              </h2>
              <p>
                A rebellion is a response. It's what happens when the pressure gets too high — a flashpoint, a surge, a refusal. Nat Turner's rebellion in 1831. The uprisings in the French Caribbean. The riots in every generation that dared to say <em>no more</em>. Rebellions are righteous. They matter. They're the fire.
              </p>
              <p>
                But fire, without architecture, burns itself out.
              </p>
              <p>
                A revolution is something different entirely. A revolution restructures the physics of the system. It doesn't react — it redesigns. It doesn't protest the plantation — it makes the plantation obsolete. The Haitian Revolution of 1791 began as a rebellion at Bois Caïman, but what Toussaint Louverture built wasn't a protest — it was a new nation. That's the difference.
              </p>
            </div>

            {/* Pull quote */}
            <div style={{
              background: 'var(--apex-panel)', border: '1px solid rgba(0,229,255,0.15)',
              padding: '2rem 2.5rem', position: 'relative',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(90deg, var(--cyan), transparent)' }} />
              <p style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', textTransform: 'uppercase',
                letterSpacing: '0.03em', lineHeight: 1.2, color: 'var(--text-primary)', margin: 0,
              }}>
                "Rebellion says: <span style={{ color: 'var(--cyan)' }}>I refuse this.</span>"<br />
                "Revolution says: <span style={{ color: 'var(--gold-bright)' }}>I'm building what replaces it.</span>"
              </p>
            </div>

            <div>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                fontSize: '1.75rem', textTransform: 'uppercase', letterSpacing: '0.04em',
                color: 'var(--text-primary)', marginBottom: '1rem',
              }}>
                Why History In Rebellion<span style={{ color: 'var(--cyan)' }}> Chooses Both.</span>
              </h2>
              <p>
                The name wasn't chosen casually. <em>History In Rebellion</em> documents the moments when people refused — the fires, the uprisings, the coalitions of the defiant. But the 9-book series exists to do something a rebellion cannot: build a permanent record, a structured architecture of truth, that outlasts the moment of defiance.
              </p>
              <p>
                The Mapuche held the Spanish off for 300 years. That wasn't a rebellion. That was a civilization-level defense strategy — organized, adaptive, and revolutionary in its endurance. We documented it because the distinction matters: they didn't just fight back. They built systems of resistance that outlasted empires.
              </p>
            </div>

            {/* HIR art image */}
            <div style={{ position: 'relative', aspectRatio: '16/8', overflow: 'hidden', margin: '1rem 0' }}>
              <Image src="/mapuche-hero.png" alt="Mapuche Resistance — History In Rebellion" fill className="object-cover"
                style={{ filter: 'brightness(0.8) saturate(1.2)' }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, transparent 50%, var(--apex-black) 100%)',
              }} />
              <div style={{ position: 'absolute', top: 12, left: 12, width: 24, height: 24,
                borderTop: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' }} />
              <div style={{ position: 'absolute', bottom: 12, right: 12, width: 24, height: 24,
                borderBottom: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' }} />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem 1rem',
                background: 'rgba(5,5,7,0.85)',
                fontFamily: "'Share Tech Mono', monospace", fontSize: '0.58rem',
                letterSpacing: '0.15em', color: 'var(--gold)',
              }}>
                SOVEREIGN DEFIANCE VOL. II — THE MAPUCHE 300-YEAR RESISTANCE // HISTORY IN REBELLION
              </div>
            </div>

            <div>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                fontSize: '1.75rem', textTransform: 'uppercase', letterSpacing: '0.04em',
                color: 'var(--text-primary)', marginBottom: '1rem',
              }}>
                The Lab Operates<span style={{ color: 'var(--gold-bright)' }}> At The Revolution Level.</span>
              </h2>
              <p>
                Here is what this means in practice for the JGBL Antigravity Lab: we don't protest the old agency model. We don't argue with consultants who charge for theory and deliver spreadsheets. We don't tweet about disruption.
              </p>
              <p>
                We build what replaces them.
              </p>
              <p>
                Astra Orion Pi replaces the 10-person agency team. History In Rebellion replaces the passive content strategy. Lead Commander replaces the expensive CRM. ThunderStrike AI replaces the $5,000-a-month marketing retainer for trade operators. Each product is a revolutionary act — not a protest, not a manifesto — a functioning alternative.
              </p>
              <p>
                That's why the motto isn't "We Fight The System." The motto is: <strong style={{ color: 'var(--text-primary)' }}>We Eat What We Kill.</strong>
              </p>
              <p>
                Because operators don't rebel. They execute.
              </p>
            </div>

            {/* Final pull quote */}
            <div style={{
              background: 'var(--apex-panel)', border: '1px solid rgba(212,148,26,0.2)',
              padding: '2rem 2.5rem', position: 'relative', margin: '1rem 0',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
              <p style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', textTransform: 'uppercase',
                letterSpacing: '0.04em', lineHeight: 1.3, color: 'var(--gold-bright)', margin: 0,
              }}>
                Don't protest the old system.<br />
                Make it obsolete.<br />
                <span style={{ color: 'var(--text-primary)' }}>That is the revolution.</span>
              </p>
            </div>

          </motion.div>

          {/* ── FOOTER NAV ──────────────────────────── */}
          <div style={{ marginTop: '4rem', paddingTop: '2rem',
            borderTop: '1px solid rgba(0,229,255,0.1)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <Link href="/blog" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              fontFamily: "'Share Tech Mono', monospace", fontSize: '0.62rem',
              letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase',
              transition: 'color 0.2s' }}>
              <ArrowLeft size={12} /> All Dispatches
            </Link>
            <Link href="/contact" className="btn-gold">
              Engage The Lab <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
