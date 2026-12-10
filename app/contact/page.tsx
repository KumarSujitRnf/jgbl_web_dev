'use client';

import Image from 'next/image';
import { ContactForm } from '@/components/contact-form';
import { motion } from 'framer-motion';
import { MapPin, Mail, Zap } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div style={{ background: 'var(--apex-black)', color: 'var(--text-primary)', minHeight: '100vh' }}>

      {/* ── PAGE HERO ─────────────────────────────── */}
      <section style={{
        position: 'relative', padding: '6rem 1.5rem 4rem',
        borderBottom: '1px solid rgba(0,229,255,0.1)', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/operator-receipts.png')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.08,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,229,255,0.05) 0%, transparent 60%), #050507',
        }} />
        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="flex justify-center mb-6">
            <span className="apex-label">// Open Channel</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(3rem, 7vw, 6rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.0, marginBottom: '1rem',
            }}>
            Initiate <span style={{ color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan-glow)' }}>Contact.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '1.05rem',
              color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7,
            }}>
            Have an idea, a challenge, or a project to scope? Tell us what you have in mind. Our consulting and implementation team can help clarify your goals and explore the right next steps.
          </motion.p>
        </div>
      </section>

      {/* ── CONTACT SPLIT ─────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-dark)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* LEFT: Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                fontSize: '1.75rem', textTransform: 'uppercase', letterSpacing: '0.04em',
                color: 'var(--text-primary)', marginBottom: '2rem',
              }}>
                Submit Your<br />
                <span style={{ color: 'var(--cyan)' }}>Project Brief</span>
              </h2>
              <div style={{
                background: 'var(--apex-panel)',
                border: '1px solid rgba(0,229,255,0.12)',
                padding: '2.5rem',
                position: 'relative',
              }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                  background: 'linear-gradient(90deg, var(--cyan), transparent)' }} />
                <ContactForm />
              </div>
            </motion.div>

            {/* RIGHT: Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

              {/* Cyber-jaguar backdrop + receipts image */}
              <div style={{
                position: 'relative', overflow: 'hidden',
                border: '1px solid rgba(0,229,255,0.15)',
                marginBottom: '0.5rem',
              }}>
                {/* Jaguar background */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `url('/apex-jaguar.webp')`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                  opacity: 0.18,
                }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, rgba(5,5,7,0.7) 0%, rgba(0,229,255,0.04) 50%, rgba(5,5,7,0.9) 100%)',
                }} />
                {/* Corner brackets */}
                <div style={{ position: 'absolute', top: 12, left: 12, width: 24, height: 24,
                  borderTop: '2px solid var(--cyan)', borderLeft: '2px solid var(--cyan)', zIndex: 2 }} />
                <div style={{ position: 'absolute', bottom: 12, right: 12, width: 24, height: 24,
                  borderBottom: '2px solid var(--cyan)', borderRight: '2px solid var(--cyan)', zIndex: 2 }} />
                {/* Content */}
                <div style={{ position: 'relative', zIndex: 1, padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Receipts image */}
                  <div style={{ position: 'relative', width: '100%', maxWidth: 280, aspectRatio: '1/1', margin: '0 auto' }}>
                    <Image src="/operator-receipts.png" alt="Operators show receipts" fill className="object-contain"
                      style={{ filter: 'drop-shadow(0 0 20px rgba(0,229,255,0.2))' }} />
                  </div>
                  {/* Contact details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {[
                      {
                        icon: MapPin, label: 'Base of Operations',
                        value: 'Miami, FL — United States', sub: null,
                      },
                      {
                        icon: Mail, label: 'Direct Line',
                        value: 'contact@jaxonglobal.com', sub: null,
                      },
                      {
                        icon: Zap, label: 'Response Protocol',
                        value: 'Within 24 hours', sub: 'No bots. No form letters. A real operator reads every brief.',
                      },
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{
                            width: 40, height: 40, border: '1px solid rgba(0,229,255,0.25)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: 'rgba(0,229,255,0.05)', flexShrink: 0,
                          }}>
                            <Icon size={16} color="var(--cyan)" />
                          </div>
                          <div>
                            <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                              letterSpacing: '0.2em', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                              {item.label}
                            </div>
                            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                              fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.04em',
                              color: 'var(--text-primary)' }}>
                              {item.value}
                            </div>
                            {item.sub && (
                              <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.8rem',
                                color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                {item.sub}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Alt: Operator Channel card — jaguar-backed gold */}
              <div style={{
                position: 'relative', overflow: 'hidden',
                border: '1px solid rgba(212,148,26,0.3)',
                padding: '1.75rem',
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `url('/apex-jaguar.webp')`,
                  backgroundSize: 'cover', backgroundPosition: 'center right',
                  opacity: 0.12,
                }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, rgba(5,5,7,0.85) 0%, rgba(212,148,26,0.04) 100%)',
                }} />
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                  background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                    fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.06em',
                    color: 'var(--gold-bright)', marginBottom: '0.5rem' }}>
                    Want To Go Faster?
                  </h3>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.875rem',
                    color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1rem' }}>
                    Talk through your idea with Astra, our AI strategist, and explore your next step with Christian.
                  </p>
                  <Link href="/live-consultation" className="btn-gold" style={{ display: 'inline-flex' }}>
                    Talk With Astra
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
