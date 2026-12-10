'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Target, Zap, Cpu, Globe } from 'lucide-react';
import Link from 'next/link';

const PILLARS = [
  {
    icon: Target,
    code: 'M-01',
    title: 'Mission',
    description: 'Combine strategic consulting with practical implementation. Clarify the goal, plan the approach, and build the systems that move the business forward.',
  },
  {
    icon: Zap,
    code: 'M-02',
    title: 'Execution',
    description: 'We test, deploy, iterate, and scale at machine speed. If it works, it ships. If it doesn\'t, we kill it fast and move.',
  },
  {
    icon: Cpu,
    code: 'M-03',
    title: 'Intelligence',
    description: 'Every operation is powered by autonomous AI swarms — Astra Orion Pi coordinates multi-agent intelligence across every front simultaneously.',
  },
  {
    icon: Globe,
    code: 'M-04',
    title: 'Scale',
    description: 'We don\'t build for today. Every system is architected to conquer at scale — automating the backbone of entire industries.',
  },
];

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--apex-black)', color: 'var(--text-primary)', minHeight: '100vh' }}>

      {/* ── PAGE HERO ─────────────────────────────── */}
      <section style={{
        position: 'relative',
        padding: '6rem 1.5rem 4rem',
        borderBottom: '1px solid rgba(0,229,255,0.1)',
        overflow: 'hidden',
      }}>
        {/* Background: AI command center */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/astra-command.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(5,5,7,0.3) 0%, rgba(5,5,7,0.95) 100%)',
        }} />

        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="flex justify-center mb-6">
            <span className="apex-label">// Intelligence Dossier</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(3rem, 7vw, 6rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.0, marginBottom: '1rem',
            }}>
            The Lab.<br />
            <span style={{ color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan-glow)' }}>The Operators.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '1.1rem',
              color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto',
              lineHeight: 1.7,
            }}>
            JGBL Antigravity Lab is the current chapter. But our operators have been in the field for 14 years — and in the AI space specifically since 2015, when fledgling machines at MIT could barely answer a basic query in natural language. While those machines were learning to talk, we were already integrating intelligent messaging systems on what was then Twitter. We don't talk about being early. Our receipts confirm it.
          </motion.p>
        </div>
      </section>

      {/* ── COMMAND CENTER SPLIT ───────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-dark)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}
            >
              <Image src="/astra-command.png" alt="Astra AI Command Center" fill className="object-cover"
                style={{ filter: 'brightness(0.85) saturate(1.2)' }} />
              {/* Cyan border overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                border: '1px solid rgba(0,229,255,0.25)',
                pointerEvents: 'none',
              }} />
              {/* Corner bracket TL */}
              <div style={{ position: 'absolute', top: 12, left: 12, width: 24, height: 24,
                borderTop: '2px solid var(--cyan)', borderLeft: '2px solid var(--cyan)' }} />
              {/* Corner bracket BR */}
              <div style={{ position: 'absolute', bottom: 12, right: 12, width: 24, height: 24,
                borderBottom: '2px solid var(--cyan)', borderRight: '2px solid var(--cyan)' }} />
              {/* Caption bar */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '0.5rem 1rem',
                background: 'rgba(5,5,7,0.85)',
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.6rem', letterSpacing: '0.15em',
                color: 'var(--cyan)',
              }}>
                ASTRA ORION PI // AI STRATEGIC DIRECTOR — SYSTEM AUTONOMY: 98%
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <span className="apex-label" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>// Origin</span>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                fontSize: 'clamp(2rem, 4vw, 3rem)', textTransform: 'uppercase',
                letterSpacing: '0.02em', lineHeight: 1.05, marginBottom: '1.5rem', marginTop: '1rem',
              }}>
                We Advise. We Build.<br />
                <span style={{ color: 'var(--gold-bright)' }}>We Put Strategy to Work.</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem',
                fontFamily: "'Barlow', sans-serif", fontSize: '0.95rem',
                color: 'var(--text-muted)', lineHeight: 1.75 }}>
                <p>
                  Most consultancies will tell you what you want to hear. We figure out what you actually need — then we build it, deploy it, and run it. That's the difference.
                </p>
                <p>
                  Our legal background means we see patterns, risks, and opportunities most agencies miss. Every engagement is treated like a case: structured analysis, calculated risk, lethal execution.
                </p>
                <p>
                  <strong style={{ color: 'var(--text-primary)' }}>AI can do two things:</strong> level the playing field or widen the gap between you and everyone else. Which one happens depends entirely on who's operating it. That's why you call us.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── OPERATOR PILLARS ──────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-black)', borderTop: '1px solid rgba(0,229,255,0.08)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="text-center mb-14">
            <span className="apex-label" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>// Operator Pillars</span>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', marginTop: '1rem',
            }}>
              How The <span style={{ color: 'var(--cyan)', textShadow: '0 0 20px var(--cyan-glow)' }}>Lab Operates</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div key={pillar.code}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="apex-card" style={{ padding: '2rem' }}>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                    letterSpacing: '0.2em', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    {pillar.code}
                  </div>
                  <div style={{ width: 40, height: 40, border: '1px solid rgba(0,229,255,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,229,255,0.05)', marginBottom: '1.25rem' }}>
                    <Icon size={18} color="var(--cyan)" />
                  </div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                    fontSize: '1.15rem', textTransform: 'uppercase', letterSpacing: '0.04em',
                    color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.875rem',
                    color: 'var(--text-muted)', lineHeight: 1.65 }}>
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── RECEIPTS CARD ─────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-panel)', borderTop: '1px solid rgba(0,229,255,0.08)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              style={{ position: 'relative', aspectRatio: '1/1', maxWidth: 480, margin: '0 auto' }}
            >
              <Image src="/operator-receipts.png" alt="JaxonGlobal consulting and implementation" fill className="object-contain" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                fontSize: 'clamp(2rem, 4vw, 3.25rem)', textTransform: 'uppercase',
                letterSpacing: '0.02em', lineHeight: 1.05, marginBottom: '1.5rem',
              }}>
                14 Years.<br />100+ Operations.<br />
                <span style={{ color: 'var(--cyan)', textShadow: '0 0 20px var(--cyan-glow)' }}>Every One Documented.</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '1rem',
                color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '2rem' }}>
                Since 2010, the Antigravity Lab has been operating across technology, media, finance, real estate, and emerging markets. We don't pitch decks. We show results.
              </p>
              <Link href="/portfolio" className="btn-apex">
                View The Portfolio
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
