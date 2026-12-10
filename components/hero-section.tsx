"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background: deep black with radial atmospheric glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 20%, rgba(0, 229, 255, 0.06) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 80%, rgba(212, 148, 26, 0.05) 0%, transparent 50%),
            #050507
          `,
        }}
      />

      {/* Hero image — cyber-jaguar command center */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/apex-jaguar.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          opacity: 0.75,
        }}
      />

      {/* Dark overlay gradient from bottom */}
      <div
        className="absolute inset-0 z-1"
        style={{
          background: `
            linear-gradient(to top, #050507 0%, transparent 50%),
            linear-gradient(to right, rgba(5,5,7,0.7) 0%, transparent 40%, transparent 60%, rgba(5,5,7,0.7) 100%)
          `,
        }}
      />

      {/* Scanline overlay */}
      <div
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.07) 2px,
            rgba(0,0,0,0.07) 4px
          )`,
        }}
      />

      {/* Corner brackets — tactical UI framing */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <div
          style={{
            width: 40,
            height: 40,
            borderTop: "2px solid #00E5FF",
            borderLeft: "2px solid #00E5FF",
            opacity: 0.7,
          }}
        />
      </div>
      <div className="absolute top-6 right-6 z-10 pointer-events-none">
        <div
          style={{
            width: 40,
            height: 40,
            borderTop: "2px solid #00E5FF",
            borderRight: "2px solid #00E5FF",
            opacity: 0.7,
          }}
        />
      </div>
      <div className="absolute bottom-20 left-6 z-10 pointer-events-none">
        <div
          style={{
            width: 40,
            height: 40,
            borderBottom: "2px solid #00E5FF",
            borderLeft: "2px solid #00E5FF",
            opacity: 0.4,
          }}
        />
      </div>
      <div className="absolute bottom-20 right-6 z-10 pointer-events-none">
        <div
          style={{
            width: 40,
            height: 40,
            borderBottom: "2px solid #00E5FF",
            borderRight: "2px solid #00E5FF",
            opacity: 0.4,
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* System label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <span
            className="apex-label"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            JGBL Antigravity Lab — System Online
          </span>
        </motion.div>

        {/* Main headline */}

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            lineHeight: 1.0,
            textTransform: "uppercase",
            letterSpacing: "0.02em",
            color: "#F0F2F5",
            marginBottom: "0.5rem",
          }}
        >
          We Are The{" "}
          <span
            style={{
              display: "block",
              color: "#00E5FF",
              textShadow:
                "0 0 40px rgba(0,229,255,0.35), 0 0 80px rgba(0,229,255,0.15)",
            }}
          >
            Apex Operator.
          </span>
        </motion.h1>

        {/* Gold subline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.25rem, 3vw, 2rem)",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "#D4941A",
            textShadow: "0 0 20px rgba(212,148,26,0.4)",
            marginTop: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          We Eat What We Kill.
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)",
            color: "rgba(240,242,245,0.65)",
            maxWidth: "580px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.7,
            letterSpacing: "0.02em",
          }}
        >
          JaxonGlobal combines strategic consulting with hands-on implementation
          in AI, digital architecture, and business growth. We help you plan the
          right move and put it into practice.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link href="/contact" className="btn-gold">
            Initiate Contact
            <ArrowRight size={16} />
          </Link>
          <Link href="/services" className="btn-apex">
            View Operations
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Operator mandate badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-12"
          style={{
            display: "inline-block",
            padding: "0.4rem 1.25rem",
            border: "1px solid rgba(0,229,255,0.2)",
            background: "rgba(0,229,255,0.04)",
          }}
        >
          <span
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              color: "rgba(0,229,255,0.6)",
              textTransform: "uppercase",
            }}
          >
            Strategic advice. Hands-on execution. Measurable results.
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={20} color="rgba(0,229,255,0.5)" />
      </motion.div>
    </section>
  );
}
