'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Phone, PhoneOff, Volume2, Shield, Zap, Radio } from 'lucide-react';
import { useVoiceConversation } from '@/hooks/useVoiceConversation';
import VoiceVisualizer from '@/components/voice-visualizer';
import Link from 'next/link';
import { AXIOM_BOOKING_URL, AXIOM_CONTACT_EMAIL } from '@/lib/axiom-public';

export default function OperatorChannelPage() {
  const [textInput, setTextInput] = useState('');

  const {
    connect,
    disconnect,
    sendTextMessage,
    isConnected,
    isLoading,
    error,
    messages,
    isListening,
    isSpeaking,
    isResponding,
    isSpeechAvailable,
    volume,
    retryMicrophone,
    microphoneError,
    isMicrophoneLoading,
  } = useVoiceConversation();

  const handleConnect = async () => {
    if (!isConnected) {
      await connect(true);
    } else {
      disconnect();
    }
  };

  const handleSendText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || !isConnected || isResponding) return;
    const msg = textInput;
    setTextInput('');
    await sendTextMessage(msg);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--apex-black)',
      color: 'var(--text-primary)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background: cyber-jaguar */}
      <div style={{
        position: 'fixed', inset: 0,
        backgroundImage: `url('/apex-jaguar.webp')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.06,
        pointerEvents: 'none',
      }} />
      {/* Cyan radial glow */}
      <div style={{
        position: 'fixed', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(0,229,255,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto', padding: '4rem 1.5rem' }}>

        {/* Back nav */}
        <Link href="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem',
          letterSpacing: '0.15em', color: 'var(--text-muted)',
          textDecoration: 'none', marginBottom: '3rem',
          transition: 'color 0.2s',
        }}>
          ← RETURN TO LAB
        </Link>

        {/* ── HEADER ──────────────────────────────── */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          {/* Status badge */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <span className="apex-label">
              <Radio size={10} style={{ marginRight: '0.5rem' }} />
              // Operator Channel — Astra Active
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2.5rem, 6vw, 5rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.0, marginBottom: '0.75rem',
            }}>
            Talk With <span style={{ color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan-glow)' }}>Astra.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '1rem',
              color: 'var(--text-muted)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7,
            }}>
            Meet Astra, JaxonGlobal's AI strategist. Bring the idea, the challenge, or the bigger ambition. She'll help you explore the options and plan your next step with Christian.
          </motion.p>
        </div>

        {/* ── MAIN COMMS PANEL ────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            background: 'var(--apex-panel)',
            border: '1px solid rgba(0,229,255,0.2)',
            padding: '3rem',
            position: 'relative',
            marginBottom: '2rem',
          }}>
          {/* Top cyan bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, var(--cyan), rgba(0,229,255,0.1))' }} />
          {/* Corner brackets */}
          <div style={{ position: 'absolute', top: 12, left: 12, width: 20, height: 20,
            borderTop: '1px solid var(--cyan)', borderLeft: '1px solid var(--cyan)' }} />
          <div style={{ position: 'absolute', bottom: 12, right: 12, width: 20, height: 20,
            borderBottom: '1px solid var(--cyan)', borderRight: '1px solid var(--cyan)' }} />

          {/* Connection status */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            {isConnected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ position: 'relative', display: 'inline-flex', width: 10, height: 10 }}>
                  <span style={{
                    position: 'absolute', inset: 0, borderRadius: '50%',
                    background: 'var(--cyan)', opacity: 0.4,
                    animation: 'ping 1s cubic-bezier(0,0,0.2,1) infinite',
                  }} />
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--cyan)', display: 'block' }} />
                </span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem',
                  letterSpacing: '0.2em', color: 'var(--cyan)', textTransform: 'uppercase' }}>
                  CHANNEL OPEN — ASTRA ONLINE
                </span>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4A5568', display: 'block' }} />
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem',
                  letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {isLoading ? 'ESTABLISHING COMMS...' : 'CHANNEL STANDBY'}
                </span>
              </div>
            )}
          </div>

          {/* Voice visualizer */}
          <div style={{ marginBottom: '2.5rem' }}>
            <VoiceVisualizer isActive={isConnected && isListening} volume={volume} />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              marginBottom: '1.5rem', padding: '0.75rem 1rem',
              background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)',
              fontFamily: "'Barlow', sans-serif", fontSize: '0.875rem', color: '#ef4444', textAlign: 'center',
            }}>
              {error}
            </div>
          )}

          {microphoneError && (
            <div role="status" style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.875rem' }}>
              <p>{microphoneError}</p>
              {isConnected && !isSpeechAvailable && (
                <button onClick={retryMicrophone} disabled={isResponding || isMicrophoneLoading}
                  className="mt-3 underline underline-offset-4 disabled:opacity-50">
                  {isMicrophoneLoading ? 'Connecting microphone…' : 'Try microphone again'}
                </button>
              )}
            </div>
          )}

          {/* Connect button */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <button onClick={handleConnect} disabled={isLoading}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '1rem 3rem',
                background: isConnected ? 'rgba(239,68,68,0.15)' : 'rgba(0,229,255,0.1)',
                border: `1px solid ${isConnected ? 'rgba(239,68,68,0.5)' : 'rgba(0,229,255,0.5)'}`,
                color: isConnected ? '#ef4444' : 'var(--cyan)',
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.12em',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                opacity: isLoading ? 0.6 : 1,
              }}>
              {isConnected ? (
                <><PhoneOff size={18} /> End conversation</>
              ) : (
                <><Phone size={18} /> {isLoading ? 'Establishing...' : 'Talk with Astra'}</>
              )}
            </button>
            {!isConnected && (
              <button onClick={() => connect(false)} disabled={isLoading}
                className="text-sm underline underline-offset-4 disabled:opacity-50"
                style={{ color: 'var(--text-muted)' }}>
                Prefer to type? Start a text chat
              </button>
            )}
          </div>

          {isConnected && (
            <div role="status" style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center',
              alignItems: 'center', gap: '0.5rem',
              fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
              letterSpacing: '0.15em', color: 'rgba(0,229,255,0.6)' }}>
              <Mic size={12} />
              {isSpeaking ? 'ASTRA IS SPEAKING' : isResponding ? 'ASTRA IS THINKING' : isListening ? 'LISTENING — TAKE YOUR TIME' : isMicrophoneLoading ? 'CONNECTING MICROPHONE' : isSpeechAvailable ? 'MICROPHONE PAUSED' : 'TYPE TO CONTINUE'}
            </div>
          )}

          {/* Text remains available when speech is unclear or the visitor prefers typing. */}
          {isConnected && (
            <form onSubmit={handleSendText}
              style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <input
                type="text"
                value={textInput}
                onChange={e => setTextInput(e.target.value)}
                placeholder="Tell Astra what you have in mind..."
                aria-label="Message to Astra"
                maxLength={6000}
                disabled={isResponding}
                style={{
                  flex: 1, padding: '0.75rem 1rem',
                  background: 'var(--apex-black)', border: '1px solid rgba(0,229,255,0.3)',
                  color: '#F0F2F5', fontFamily: "'Barlow', sans-serif", fontSize: '0.9rem',
                  outline: 'none', letterSpacing: '0.02em',
                }}
              />
              <button type="submit" disabled={isResponding || !textInput.trim()}
                style={{
                  padding: '0.75rem 1.25rem',
                  background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.4)',
                  color: 'var(--cyan)', fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 800, fontSize: '0.85rem', textTransform: 'uppercase',
                  letterSpacing: '0.1em', cursor: isResponding ? 'wait' : 'pointer', opacity: isResponding ? 0.5 : 1,
                }}>
                {isResponding ? 'ONE MOMENT' : 'SEND'}
              </button>
            </form>
          )}
        </motion.div>

        <section aria-label="Speak with Christian" className="apex-card mb-8" style={{ padding: '1.5rem' }}>
          <h2 className="text-xl font-semibold mb-2">Ready to speak with Christian?</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Email Christian to discuss your goals, scope, and next steps, or check the calendar for consultation times.
            You can go straight to him at any point. If no calendar times are available, email him to arrange a conversation.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${AXIOM_CONTACT_EMAIL}`} className="btn-gold">Email Christian</a>
            <a href={AXIOM_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-cyan">
              Check consultation times
            </a>
          </div>
          <p className="text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
            This chat does not transfer calls or automatically forward your conversation. Complete the booking or send your email to reach Christian.
          </p>
        </section>

        {/* ── TRANSCRIPT ──────────────────────────── */}
        {messages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              background: 'var(--apex-panel)', border: '1px solid rgba(0,229,255,0.1)',
              padding: '1.5rem', maxHeight: 320, overflowY: 'auto', marginBottom: '2rem',
            }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Volume2 size={14} color="var(--cyan)" />
              <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Transmission Log
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{
                    maxWidth: '80%', padding: '0.6rem 0.9rem',
                    background: msg.role === 'user' ? 'rgba(0,229,255,0.1)' : 'rgba(212,148,26,0.08)',
                    border: `1px solid ${msg.role === 'user' ? 'rgba(0,229,255,0.25)' : 'rgba(212,148,26,0.2)'}`,
                  }}>
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.55rem',
                      letterSpacing: '0.15em', marginBottom: '0.25rem',
                      color: msg.role === 'user' ? 'rgba(0,229,255,0.6)' : 'rgba(212,148,26,0.7)',
                      textTransform: 'uppercase' }}>
                      {msg.role === 'user' ? 'YOU' : 'ASTRA'}
                    </div>
                    <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.875rem',
                      color: 'var(--text-primary)', lineHeight: 1.5 }}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── INFO CARDS ──────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: Shield,
              title: 'Astra Protocol',
              desc: 'A calm, curious AI guide who helps clarify the objective and explore practical options.',
            },
            {
              icon: Zap,
              title: 'A Clear Next Step',
              desc: 'Explore your idea here, then choose a consultation with Christian when you are ready.',
            },
            {
              icon: Mic,
              title: 'Voice or Text',
              desc: 'Speak naturally or type at your own pace. If something is unclear, Astra will ask a gentle follow-up.',
            },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="apex-card" style={{ padding: '1.5rem' }}>
                <div style={{ width: 36, height: 36, border: '1px solid rgba(0,229,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(0,229,255,0.05)', marginBottom: '1rem' }}>
                  <Icon size={16} color="var(--cyan)" />
                </div>
                <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                  fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em',
                  color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{card.title}</h4>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.825rem',
                  color: 'var(--text-muted)', lineHeight: 1.6 }}>{card.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
