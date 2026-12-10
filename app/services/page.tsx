'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Workflow, Bot, TrendingUp, Mic, Zap, Code, Search, Share2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const OPERATIONS = [
  {
    icon: Zap,
    code: 'OPS-01',
    title: 'Astra Orion Pi — Swarm Core',
    tagline: 'The brain behind every operation.',
    description: 'Our proprietary multi-agent AI orchestration layer. Astra coordinates intelligence across every front simultaneously — content, CRM, lead gen, analytics, and execution. This is not a chatbot. This is a command center.',
    image: '/astra-command.png',
  },
  {
    icon: Workflow,
    code: 'OPS-02',
    title: 'Autonomous Business Systems',
    tagline: 'Machines that work while you sleep.',
    description: 'We design and deploy intelligent agent stacks that automate the backbone of entire operations — intake, ops, fulfillment, revenue loops. Zero manual overhead at scale.',
    image: '/apex-jaguar.webp',
  },
  {
    icon: Bot,
    code: 'OPS-03',
    title: 'Precision Digital Architecture',
    tagline: 'Zero fluff. Pure infrastructure.',
    description: 'End-to-end technical systems built for speed, scale, and surgical execution. Next.js, Supabase, serverless APIs, headless CMS — whatever the mission requires.',
    image: '/astra-command.png',
  },
  {
    icon: TrendingUp,
    code: 'OPS-04',
    title: 'Algorithmic Growth Engines',
    tagline: 'Data in. Market dominance out.',
    description: 'We identify friction, deploy data swarms, and architect predictable revenue engines. SEO, paid acquisition, conversion architecture — all data-driven, no gut-feel campaigns.',
    image: '/operator-receipts.png',
  },
  {
    icon: Mic,
    code: 'OPS-05',
    title: 'Cinematic Narrative Swarms',
    tagline: 'Own the narrative at scale.',
    description: 'High-velocity media engines built to flood every platform with premium content. Video, social, long-form, short-form — deployed simultaneously at machine speed.',
    image: '/kill-the-cringe.png',
  },
  {
    icon: Code,
    code: 'OPS-06',
    title: 'Full-Stack Product Development',
    tagline: 'Idea to production. Fast.',
    description: 'We design, build, and ship complete digital products — SaaS platforms, marketplaces, internal tools, consumer apps. No mockup-only agencies here.',
    image: '/phygital-auth.png',
  },
  {
    icon: Search,
    code: 'OPS-07',
    title: 'Intelligence & Market Reconnaissance',
    tagline: 'Know the battlefield before the battle.',
    description: 'Competitive analysis, market mapping, customer intelligence, and opportunity identification — all systematized so you never go in blind.',
    image: '/mapuche-hero.png',
  },
  {
    icon: Share2,
    code: 'OPS-08',
    title: 'Phygital Asset Architecture',
    tagline: 'Physical meets digital.',
    description: 'NFC-authenticated physical assets, blockchain verification, digital-physical product bridges. We build the infrastructure where the real world meets the digital economy.',
    image: '/phygital-auth.png',
  },
];

export default function ServicesPage() {
  return (
    <div style={{ background: 'var(--apex-black)', color: 'var(--text-primary)', minHeight: '100vh' }}>

      {/* ── PAGE HERO ─────────────────────────────── */}
      <section style={{
        position: 'relative', padding: '6rem 1.5rem 4rem',
        borderBottom: '1px solid rgba(0,229,255,0.1)', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/astra-command.png')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.12,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(5,5,7,0.5) 0%, rgba(5,5,7,0.98) 100%)',
        }} />
        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="flex justify-center mb-6">
            <span className="apex-label">// Operations Dossier</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(3rem, 7vw, 6rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.0, marginBottom: '1rem',
            }}>
            What We <span style={{ color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan-glow)' }}>Deploy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '1.1rem',
              color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7,
            }}>
            Each operation is a precision weapon — built to conquer a specific vertical, built to scale, built to last.
          </motion.p>
        </div>
      </section>

      {/* ── FEATURED: ASTRA SPLIT ─────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-panel)', borderBottom: '1px solid rgba(212,148,26,0.15)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <span className="apex-label" style={{ marginBottom: '1.5rem', display: 'inline-flex',
                borderColor: 'rgba(212,148,26,0.3)', color: 'var(--gold)', background: 'rgba(212,148,26,0.05)' }}>
                // Flagship Operation
              </span>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem',
                letterSpacing: '0.2em', color: 'var(--text-muted)', margin: '1rem 0 0.5rem' }}>
                OPS-01
              </div>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textTransform: 'uppercase',
                letterSpacing: '0.02em', lineHeight: 1.05, marginBottom: '0.75rem',
              }}>
                Astra Orion Pi
              </h2>
              <p style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.1em',
                color: 'var(--gold)', marginBottom: '1.5rem',
              }}>
                The Swarm Intelligence Core.
              </p>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '1rem',
                color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '2rem' }}>
                Astra Orion Pi is our proprietary multi-agent orchestration layer. It coordinates AI intelligence across every front simultaneously — content deployment, CRM automation, lead qualification, market reconnaissance, and operational execution. This is not a chatbot. This is a command center.
              </p>
              <Link href="/live-consultation" className="btn-gold">
                Talk With Astra
                <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
              <Image src="/astra-command.png" alt="Astra Orion Pi Command Center" fill className="object-cover"
                style={{ filter: 'brightness(0.9) saturate(1.1)' }} />
              <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(212,148,26,0.3)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', top: 12, left: 12, width: 24, height: 24,
                borderTop: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' }} />
              <div style={{ position: 'absolute', bottom: 12, right: 12, width: 24, height: 24,
                borderBottom: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' }} />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '0.5rem 1rem', background: 'rgba(5,5,7,0.9)',
                fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                letterSpacing: '0.15em', color: 'var(--gold)',
              }}>
                SYSTEM AUTONOMY: 98% // SWARMS: ACTIVE // ASTRA ORION PI v2.1
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ALL OPERATIONS GRID ───────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-dark)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="text-center mb-14">
            <span className="apex-label" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>// Full Operations Stack</span>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', marginTop: '1rem',
            }}>
              Every <span style={{ color: 'var(--cyan)', textShadow: '0 0 20px var(--cyan-glow)' }}>Weapon</span> In The Arsenal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPERATIONS.slice(1).map((op, i) => {
              const Icon = op.icon;
              return (
                <motion.div key={op.code}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="apex-card" style={{ padding: 0, overflow: 'hidden' }}>
                  {/* Cinematic image header */}
                  <div style={{ position: 'relative', aspectRatio: '16/7', overflow: 'hidden' }}>
                    <Image src={op.image} alt={op.title} fill className="object-cover"
                      style={{ filter: 'brightness(0.75) saturate(1.1)' }} />
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to bottom, transparent 40%, var(--apex-panel) 100%)',
                    }} />
                  </div>
                  <div style={{ padding: '1.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                      <div style={{ width: 36, height: 36, border: '1px solid rgba(0,229,255,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'rgba(0,229,255,0.05)', flexShrink: 0 }}>
                        <Icon size={16} color="var(--cyan)" />
                      </div>
                      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                        letterSpacing: '0.2em', color: 'var(--text-muted)' }}>{op.code}</div>
                    </div>
                    <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                      fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.04em',
                      color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                      {op.title}
                    </h3>
                    <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                      fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em',
                      color: 'var(--cyan)', marginBottom: '0.85rem' }}>
                      {op.tagline}
                    </p>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.875rem',
                      color: 'var(--text-muted)', lineHeight: 1.65 }}>
                      {op.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── KILL THE CRINGE ───────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-black)', borderTop: '1px solid rgba(0,229,255,0.08)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textTransform: 'uppercase',
                letterSpacing: '0.02em', lineHeight: 1.05, marginBottom: '1.5rem',
              }}>
                NO SHORTCUTS.<br />NO EXCUSES.<br />NO BULLSH<span style={{ color: 'var(--gold-bright)' }}>*</span>T.<br />
                <span style={{ color: 'var(--gold-bright)', textShadow: '0 0 20px var(--gold-glow)' }}>IN <span style={{ color: '#FACC15', textShadow: '0 0 20px rgba(250,204,21,0.5)' }}>ANY</span> ORDER.</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '1rem',
                color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '2rem' }}>
                We don&apos;t do fluff campaigns, vanity metrics, or generic templates. Every operation we run is built around real outcomes — revenue, reach, dominance. If you want an agency that tells you what you want to hear, we are not your people.
              </p>
              <Link href="/contact" className="btn-gold">
                Initiate Contact
                <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              style={{ position: 'relative', aspectRatio: '1/1', maxWidth: 480, margin: '0 auto' }}>
              <Image src="/kill-the-cringe.png" alt="Kill the Cringe. Authenticity scales." fill className="object-contain" />
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
