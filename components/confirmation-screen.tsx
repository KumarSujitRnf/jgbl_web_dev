'use client';

import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Zap, Clock, FileText } from 'lucide-react';
import Link from 'next/link';

interface ConfirmationScreenProps {
  name: string;
  leadScore?: string;
}

export function ConfirmationScreen({ name, leadScore }: ConfirmationScreenProps) {
  const firstName = name.split(' ')[0];
  const isHot = leadScore === 'hot';

  const timelineSteps = [
    {
      icon: FileText,
      label: '01',
      title: 'Brief Under Review',
      description: 'Your transmission is being analyzed by a senior operator.',
    },
    {
      icon: Clock,
      label: '02',
      title: isHot ? 'Priority Response — 12 Hours' : 'Response — 24 Hours',
      description: isHot
        ? 'You\'ve been flagged as high-priority. Expect direct contact fast.'
        : 'A tailored tactical assessment will be sent to your inbox.',
    },
    {
      icon: Zap,
      label: '03',
      title: 'Deployment Strategy',
      description: 'If there\'s a fit, we deliver a custom operation plan — not a generic proposal.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '3rem 2rem',
      }}
    >
      {/* Pulse ring */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
        style={{ position: 'relative', marginBottom: '2rem' }}
      >
        <motion.div
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(0,229,255,0.4)',
              '0 0 0 20px rgba(0,229,255,0)',
            ],
          }}
          transition={{ duration: 1.5, repeat: 2, ease: 'easeOut' }}
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid var(--cyan)',
            background: 'rgba(0,229,255,0.08)',
          }}
        >
          <CheckCircle size={28} color="var(--cyan)" />
        </motion.div>
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <span
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            color: 'rgba(0,229,255,0.6)',
            display: 'block',
            marginBottom: '0.75rem',
          }}
        >
          // TRANSMISSION CONFIRMED
        </span>
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            textTransform: 'uppercase',
            letterSpacing: '0.03em',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            marginBottom: '1rem',
          }}
        >
          {isHot ? (
            <>
              <span style={{ color: 'var(--gold-bright, #D4941A)' }}>Priority Flagged.</span>
              <br />
              We're on It, {firstName}.
            </>
          ) : (
            <>
              Brief Received,{' '}
              <span style={{ color: 'var(--cyan)', textShadow: '0 0 20px rgba(0,229,255,0.3)' }}>
                {firstName}.
              </span>
            </>
          )}
        </h2>
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            maxWidth: 420,
            margin: '0 auto',
            lineHeight: 1.7,
          }}
        >
          {isHot
            ? 'Your project has been escalated to a senior operator. You\'ll hear from us within 12 hours.'
            : 'A real operator is reviewing your brief right now. Not a bot, not a template — a human with context.'}
        </p>
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        style={{
          width: '100%',
          maxWidth: 440,
          margin: '2.5rem auto 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          textAlign: 'left',
        }}
      >
        {timelineSteps.map((step, i) => {
          const StepIcon = step.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.15, duration: 0.4 }}
              style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  border: '1px solid rgba(0,229,255,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  background: 'rgba(0,229,255,0.04)',
                }}
              >
                <StepIcon size={14} color="var(--cyan)" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--text-primary)',
                    marginBottom: '0.2rem',
                  }}
                >
                  {step.title}
                </div>
                <div
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.6,
                  }}
                >
                  {step.description}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.4 }}
        style={{ marginTop: '2.5rem' }}
      >
        <Link
          href="/blog"
          className="btn-gold"
          style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}
        >
          Read Our Latest Intel
          <ArrowRight size={14} />
        </Link>
      </motion.div>
    </motion.div>
  );
}
