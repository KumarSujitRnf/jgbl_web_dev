"use client";

import { HeroSection } from "@/components/hero-section";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Bot,
  Workflow,
  TrendingUp,
  Mic,
  Zap,
  ArrowRight,
  Target,
  Cpu,
  Globe,
} from "lucide-react";
import { useInView } from "react-intersection-observer";

// Apex Operator service verticals
const VERTICALS = [
  {
    icon: Workflow,
    code: "ABS-01",
    title: "Autonomous Business Systems",
    tagline: "Machines that work while you sleep.",
    description:
      "We deploy intelligent agent stacks that automate the backbone of entire operations — intake, ops, fulfillment, and revenue loops.",
  },
  {
    icon: Bot,
    code: "PDA-02",
    title: "Precision Digital Architecture",
    tagline: "Zero fluff. Pure infrastructure.",
    description:
      "End-to-end technical systems built for scale, speed, and surgical execution. No bloat. No apologies.",
  },
  {
    icon: TrendingUp,
    code: "AGE-03",
    title: "Algorithmic Growth Engines",
    tagline: "Data swarms. Market dominance.",
    description:
      "We identify friction points, deploy data swarms, and architect predictable revenue engines that own the market.",
  },
  {
    icon: Mic,
    code: "CNS-04",
    title: "Cinematic Narrative Swarms",
    tagline: "Own the narrative at scale.",
    description:
      "High-velocity media deployment engines built to flood every platform with premium content that moves markets.",
  },
  {
    icon: Zap,
    code: "AOP-05",
    title: "Astra Orion Pi",
    tagline: "The swarm intelligence core.",
    description:
      "Our proprietary multi-agent orchestration layer. This is the brain powering every operation across every front simultaneously.",
    featured: true,
  },
];

const OPERATOR_MANDATES = [
  "We identify the friction, deploy the swarms, and architect the future",
  "Zero passive AI agency fluff — only lethal execution",
  "Multi-front offensive across every vertical that matters",
  "Automating the backbone of the economy for maximum scale",
  "Building autonomous machines to conquer specific markets",
];

const STATS = [
  { value: "14+", label: "Years Operating" },
  { value: "100+", label: "Missions Completed" },
  { value: "5", label: "Active Swarms" },
  { value: "98%", label: "Mission Success Rate" },
];

export default function HomePage() {
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [verticalsRef, verticalsInView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  return (
    <div
      style={{ background: "var(--apex-black)", color: "var(--text-primary)" }}
    >
      {/* ==========================================
          HERO
          ========================================== */}
      <HeroSection />

      {/* ==========================================
          STATS BAR
          ========================================== */}
      <section
        ref={statsRef}
        style={{
          borderTop: "1px solid rgba(0,229,255,0.12)",
          borderBottom: "1px solid rgba(0,229,255,0.12)",
          background: "var(--apex-panel)",
          padding: "3rem 0",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="apex-stat"
              >
                <span className="apex-stat-number">{stat.value}</span>
                <span className="apex-stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          ACTIVE VERTICALS
          ========================================== */}
      <section
        ref={verticalsRef}
        style={{ padding: "6rem 0", background: "var(--apex-dark)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={verticalsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-6">
              <span className="apex-label">Active Verticals</span>
            </div>
            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                textTransform: "uppercase",
                letterSpacing: "0.02em",
                color: "var(--text-primary)",
                lineHeight: 1.05,
              }}
            >
              The Lab Is{" "}
              <span
                style={{
                  color: "var(--cyan)",
                  textShadow: "0 0 30px var(--cyan-glow)",
                }}
              >
                Operational
              </span>
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                maxWidth: 560,
                margin: "1rem auto 0",
                fontFamily: "'Barlow', sans-serif",
                lineHeight: 1.7,
              }}
            >
              We don't build software for the sake of writing code. Every
              vertical is a weapon — built to conquer, built to scale.
            </p>
          </motion.div>

          {/* Vertical cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERTICALS.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.code}
                  initial={{ opacity: 0, y: 30 }}
                  animate={verticalsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="apex-card"
                  style={{
                    padding: "2rem",
                    gridColumn: v.featured ? "span 1" : undefined,
                    borderColor: v.featured
                      ? "rgba(212,148,26,0.4)"
                      : undefined,
                    boxShadow: v.featured
                      ? "0 0 30px rgba(212,148,26,0.1)"
                      : undefined,
                  }}
                >
                  {/* Code label */}
                  <div
                    style={{
                      fontFamily: "'Share Tech Mono', monospace",
                      fontSize: "0.6rem",
                      letterSpacing: "0.2em",
                      color: v.featured ? "var(--gold)" : "var(--text-muted)",
                      marginBottom: "1rem",
                    }}
                  >
                    {v.code}
                  </div>

                  {/* Icon */}
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `1px solid ${v.featured ? "rgba(212,148,26,0.5)" : "rgba(0,229,255,0.3)"}`,
                      marginBottom: "1.25rem",
                      background: v.featured
                        ? "rgba(212,148,26,0.08)"
                        : "rgba(0,229,255,0.05)",
                    }}
                  >
                    <Icon
                      size={18}
                      color={v.featured ? "var(--gold)" : "var(--cyan)"}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 800,
                      fontSize: "1.25rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      color: "var(--text-primary)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {v.title}
                  </h3>

                  {/* Tagline */}
                  <p
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: v.featured ? "var(--gold)" : "var(--cyan)",
                      marginBottom: "0.85rem",
                    }}
                  >
                    {v.tagline}
                  </p>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: "0.9rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.65,
                    }}
                  >
                    {v.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* CTA under verticals */}
          <div className="text-center mt-12">
            <Link href="/services" className="btn-apex">
              View Full Operations Dossier
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          APEX OPERATOR STANCE
          ========================================== */}
      <section
        style={{
          padding: "6rem 0",
          background: "var(--apex-black)",
          borderTop: "1px solid rgba(0,229,255,0.08)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* LEFT: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6">
                <span className="apex-label">Operator Mandate</span>
              </div>
              <h2
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                  lineHeight: 1.05,
                  marginBottom: "1.5rem",
                }}
              >
                Strategic Consulting.
                <br />
                <span
                  style={{
                    color: "var(--gold-bright)",
                    textShadow: "0 0 20px var(--gold-glow)",
                  }}
                >
                  Hands-On Implementation.
                </span>
              </h2>
              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "1rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.75,
                  marginBottom: "2rem",
                }}
              >
                We are unapologetic operators. We aren't here to play the game —
                we are here to change the physics of the marketplace. At the
                JaxonGlobal Antigravity Lab, we live by one rule:{" "}
                <strong style={{ color: "var(--text-primary)" }}>
                  We eat what we kill.
                </strong>
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                }}
              >
                {OPERATOR_MANDATES.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.75rem",
                    }}
                  >
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        background: "var(--cyan)",
                        boxShadow: "0 0 8px var(--cyan)",
                        flexShrink: 0,
                        marginTop: "0.45rem",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: "0.95rem",
                        color: "rgba(240,242,245,0.8)",
                        lineHeight: 1.5,
                      }}
                    >
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: Quote card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                style={{
                  background: "var(--apex-panel)",
                  border: "1px solid rgba(0,229,255,0.15)",
                  padding: "3rem",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Top accent bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background:
                      "linear-gradient(90deg, var(--cyan), var(--gold), transparent)",
                  }}
                />

                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "4rem",
                    color: "rgba(0,229,255,0.15)",
                    lineHeight: 1,
                    marginBottom: "1rem",
                  }}
                >
                  "
                </div>
                <p
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "var(--text-primary)",
                    lineHeight: 1.2,
                    marginBottom: "2rem",
                  }}
                >
                  The Swarms Are In The Air. The mission is active.
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    borderTop: "1px solid rgba(0,229,255,0.1)",
                    paddingTop: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      border: "1px solid var(--cyan)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Target size={16} color="var(--cyan)" />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--text-primary)",
                      }}
                    >
                      JGBL Antigravity Lab
                    </div>
                    <div
                      style={{
                        fontFamily: "'Share Tech Mono', monospace",
                        fontSize: "0.6rem",
                        color: "var(--cyan)",
                        letterSpacing: "0.15em",
                      }}
                    >
                      APEX OPERATOR — EST. 2010
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==========================================
          FINAL CTA
          ========================================== */}
      <section
        style={{
          padding: "6rem 0",
          background: "var(--apex-panel)",
          borderTop: "1px solid rgba(0,229,255,0.12)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(0,229,255,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="max-w-4xl mx-auto px-6 text-center"
          style={{ position: "relative" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex justify-center mb-6">
              <span className="apex-label">Mission Status: Active</span>
            </div>
            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                textTransform: "uppercase",
                letterSpacing: "0.02em",
                lineHeight: 1.0,
                marginBottom: "1.5rem",
              }}
            >
              Ready To Operate
              <br />
              <span
                style={{
                  color: "var(--cyan)",
                  textShadow: "0 0 30px var(--cyan-glow)",
                }}
              >
                At The Apex?
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "1.05rem",
                color: "var(--text-muted)",
                maxWidth: 520,
                margin: "0 auto 2.5rem",
                lineHeight: 1.7,
              }}
            >
              We deploy autonomous systems to change the physics of the
              marketplace. Step inside the Lab — if you can handle what's
              inside.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-gold">
                Initiate Contact
                <ArrowRight size={16} />
              </Link>
              <Link href="/live-consultation" className="btn-apex">
                <Mic size={16} />
                Operator Comms
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
