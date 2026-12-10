'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { FoodflixPlayArt } from '@/components/foodflix-play-art';

// ─────────────────────────────────────────────
// REAL JGBL ANTIGRAVITY LAB PROJECTS
// No fabrications. We eat what we kill.
// ─────────────────────────────────────────────
type ProjectLink = { label: string; href: string };

type Project = {
  code: string;
  name: string;
  category: string;
  vertical: string;
  tagline: string;
  description: string;
  image: string;
  status: string;
  accent: string;
  featured: boolean;
  links?: ProjectLink[];
};

const PROJECTS: Project[] = [
  {
    code: 'LAB-01',
    name: 'Astra Orion Pi',
    category: 'AI / Swarm Intelligence',
    vertical: 'Internal Infrastructure',
    tagline: 'The brain powering every operation in the Lab.',
    description:
      'Not a chatbot. A multi-agent AI strategic director that manages cross-platform engagement, writes native captions for four different algorithms, orchestrates launch pipelines, and executes while we sleep. If it happens in the Lab, Astra knows first.',
    image: '/astra-command.png',
    status: 'ACTIVE',
    accent: 'cyan',
    featured: true,
  },
  {
    code: 'LAB-02',
    name: 'History In Rebellion',
    category: 'Publishing / Media',
    vertical: 'Premium Intellectual Property',
    tagline: 'A 9-book epic built to stress-test the entire Lab.',
    description:
      "A premium historical publishing brand covering the world's most consequential uprisings — from Bois Caïman to Nat Turner. Built on our own autonomous content infrastructure from manuscript to fulfillment. Cinematic dioramas, phygital wax-seal assets, and a tiered Vault for the hardcore reader.",
    image: '/mapuche-hero.png',
    status: 'LIVE',
    accent: 'gold',
    featured: true,
  },
  {
    code: 'LAB-13',
    name: 'Foodflix Media',
    category: 'Food / Media',
    vertical: 'Media & Culinary Innovation',
    tagline: 'Food media built on investigation and craft.',
    description:
      'The parent media company connecting Fractured Food, Eduble Chefs, FusiFood, and FoodFlix Play. Investigative food journalism, culinary craft, food technology, and games — bringing reporting, craft, and interactive storytelling together under one roof.',
    image: '/foodflix-media-hero.jpg',
    status: 'LIVE',
    accent: 'gold',
    featured: true,
    links: [{ label: 'Visit Foodflix Media', href: 'https://foodflixmedia.com' }],
  },
  {
    code: 'LAB-14',
    name: 'Fractured Food',
    category: 'Investigative / Food Media',
    vertical: 'Food Journalism',
    tagline: 'Reporting on what the food industry leaves unexamined.',
    description:
      'The investigative food media property within Foodflix Media. Case files examine ingredients, supply chains, and regulatory gaps, while the Wire Room brings together federal food recall data and corporate violation histories.',
    image: '/fractured-food-hero.jpg',
    status: 'LIVE',
    accent: 'gold',
    featured: true,
    links: [{ label: 'Explore Fractured Food', href: 'https://fracturedfood.com' }],
  },
  {
    code: 'LAB-15',
    name: 'FoodFlix Play',
    category: 'Games / Interactive Media',
    vertical: 'Foodflix Media Games Division',
    tagline: 'Food history becomes a world you can enter.',
    description:
      'The game division of Foodflix Media. Its featured adventure, Forgotten Feasts: The Game, follows a caravan along the Silk Road in 1336 — 22 waypoints, four distinct characters, and choices shaped by food, trade, and survival. Explore the journey and join the caravan ahead of departure.',
    image: '/forgotten-feasts/terrain-relief.jpg',
    status: 'LIVE',
    accent: 'gold',
    featured: true,
    links: [
      { label: 'Discover Forgotten Feasts: The Game', href: 'https://forgotten-feasts-game.vercel.app/forgottenfeastsgame' },
      { label: 'Explore FoodFlix Play', href: 'https://play.foodflixmedia.com' },
    ],
  },
  {
    code: 'LAB-03',
    name: 'Lead Commander',
    links: [{ label: 'Visit Lead Commander', href: 'https://leadcommander.us' }],
    category: 'SaaS / CRM Intelligence',
    vertical: 'Sales Infrastructure',
    tagline: 'Built because nothing in the market was fast enough.',
    description:
      'An AI-powered outreach intelligence layer built out of operational necessity. We needed to manage massive cadences without sounding like a robot — so we built the system ourselves. Lead enrichment, Supabase telemetry, GHL integration. Zero lag. Zero leaks.',
    image: '/astra-command.png',
    status: 'TESTING',
    accent: 'cyan',
    featured: false,
  },
  {
    code: 'LAB-04',
    name: 'B.A.B.O.S. / Breez Banner Systems',
    links: [
      { label: 'Explore B.A.B.O.S.', href: 'https://babos.us' },
      { label: 'Visit Breez', href: 'https://breezbannersystems.com' },
    ],
    category: 'Smart City / Municipal Tech',
    vertical: 'Infrastructure & Trade',
    tagline: 'Smart city banner programs for municipalities.',
    description:
      'Banner advertising infrastructure engineered for municipalities, trade corridors, and smart city deployments. Where physical infrastructure meets digital revenue architecture. BABOS is the parent intelligence system. Breez is the deployment engine.',
    image: '/babos-banner-hero.png',
    status: 'ACTIVE',
    accent: 'cyan',
    featured: false,
  },
  {
    code: 'LAB-05',
    name: 'TradeGenie AI',
    links: [{ label: 'Preview TradeGenie AI', href: 'https://tradegenie-ai.vercel.app' }],
    category: 'AI / Website Builder',
    vertical: 'Trade Industry',
    tagline: 'The website vending machine for the trades.',
    description:
      'Choose your trade, enter your business details, and get a website built for your business. TradeGenie AI generates the layout, service copy, and local SEO for HVAC, plumbing, electrical, roofing, and other trade operators. Marketing tools and an AI voice dispatcher extend the site into a system for attracting customers and booking jobs.',
    image: '/operator-receipts.png',
    status: 'COMING SOON',
    accent: 'gold',
    featured: false,
  },
  {
    code: 'LAB-06',
    name: 'ThunderStrike AI',
    category: 'AI / Video Engine',
    vertical: 'E-Commerce',
    tagline: 'Algorithmic video creation and dissemination.',
    description:
      'An automated video creation and dissemination tool built for e-commerce scale. ThunderStrike utilizes algorithmic intelligence to generate, optimize, and distribute high-converting video content across YouTube and other leverage platforms. It doesn\'t just create the asset — it is hardwired to understand the algorithms that distribute it.',
    image: '/thunderstrike-hero.png',
    status: 'ACTIVE',
    accent: 'cyan',
    featured: false,
  },
  {
    code: 'LAB-07',
    name: 'HVAC Guyz ATL',
    links: [{ label: 'Visit HVAC Guyz ATL', href: 'https://hvacguyzatl.com' }],
    category: 'Trade Operations',
    vertical: 'Home Services',
    tagline: "The Lab's own trade operation. We eat what we kill.",
    description:
      "An in-house trade operation in Atlanta. HVAC Guyz is not a client — it's ours. It runs on the same systems we sell: ThunderStrike AI infrastructure, automated scheduling, digital lead funnels. We built the tool; we proved it in the field.",
    image: '/hvac-guyz-hero.png',
    status: 'OPERATING',
    accent: 'gold',
    featured: false,
  },
  {
    code: 'LAB-08',
    name: 'Eduble Chefs',
    links: [{ label: 'Explore Eduble Chefs', href: 'https://edublechefs.com' }],
    category: 'Culinary / Digital Media',
    vertical: 'Culinary Craft & Digital Content',
    tagline: 'Culinary craft for the digital generation.',
    description:
      'A celebration of culinary craft through food, technique, and creative exploration. Eduble Chefs brings the art and practice of cooking into the digital world — connecting culinary inspiration with the creativity of the kitchen.',
    image: '/eduble-chefs-hero.png',
    status: 'NEARLY COMPLETE',
    accent: 'cyan',
    featured: true,
  },
  {
    code: 'LAB-09',
    name: 'Eduble Chefs Catering',
    category: 'Food & Hospitality',
    vertical: 'Catering Logistics',
    tagline: 'Logistics intelligence for large-scale food service.',
    description:
      'A catering logistics platform built to solve the coordination chaos behind large-scale food service operations. From ordering and vendor coordination to scheduling and fulfillment tracking — Eduble Chefs Catering brings predictable operational control to an industry that runs on controlled chaos.',
    image: '/fork-frenzy-hero.png',
    status: 'IN DEVELOPMENT',
    accent: 'cyan',
    featured: false,
  },
  {
    code: 'LAB-10',
    name: 'Unohu Worldwide',
    category: 'Art / Gallery',
    vertical: 'Phygital Commerce',
    tagline: 'Immersive 3D art experiences. No gallery required.',
    description:
      'A global art platform deploying immersive 3D gallery environments. Artists get world-class presentation. Collectors get a digital-native acquisition experience. Phygital authentication bridges the gap between the physical canvas and the blockchain.',
    image: '/phygital-auth.png',
    status: 'ACTIVE',
    accent: 'gold',
    featured: false,
  },
  {
    code: 'LAB-11',
    name: 'AlejandraInDesign',
    category: 'Design / Manufacturing',
    vertical: 'Creative Services',
    tagline: 'From first sketch to production — one command center.',
    description:
      'End-to-end iteration design and manufacturing from a single command and design center. AlejandraInDesign collapses the distance between concept, design execution, and production — enabling a single operator to take a product from first sketch through manufacturing iteration without handing off to a chain of intermediaries.',
    image: '/alejandra-design-hero.png',
    status: 'ACTIVE',
    accent: 'cyan',
    featured: false,
  },
  {
    code: 'LAB-12',
    name: 'Victorious Women',
    category: 'Education / Upliftment',
    vertical: 'Community & Social Impact',
    tagline: 'Fighting age-based marginalization with real infrastructure.',
    description:
      'Unmarried women 50+ face poverty at twice the rate of men — three out of five can\'t cover basic daily needs. Victorious addresses this head-on with an educational platform delivering life-coaching, leadership development, and career training for women who\'ve been sidelined by age. Not inspiration. Infrastructure. Because the system failed them — we built a new one.',
    image: '/victorious-women-hero.png',
    status: 'ACTIVE',
    accent: 'gold',
    featured: false,
  },
];

const STATUS_COLORS: Record<string, string> = {
  'ACTIVE': '#00E5FF',
  'LIVE': '#00E5FF',
  'OPERATING': '#D4941A',
  'IN DEVELOPMENT': '#94A3B8',
  'TESTING': '#D4941A',
  'COMING SOON': '#D4941A',
  'NEARLY COMPLETE': '#D4941A',
};

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links?.length) return null;

  return (
    <div className="flex flex-wrap gap-3 mt-6">
      {project.links.map(link => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} (opens in a new tab)`}
          className="inline-flex items-center gap-2 rounded-sm border px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{
            color: project.accent === 'gold' ? 'var(--gold-bright)' : 'var(--cyan)',
            borderColor: project.accent === 'gold' ? 'rgba(212,148,26,0.4)' : 'rgba(0,229,255,0.3)',
          }}
        >
          {link.label} <ArrowRight size={15} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default function PortfolioPage() {
  const featured = PROJECTS.filter(p => p.featured);
  const rest = PROJECTS.filter(p => !p.featured);

  return (
    <div style={{ background: 'var(--apex-black)', color: 'var(--text-primary)', minHeight: '100vh' }}>

      {/* ── PAGE HERO ─────────────────────────────── */}
      <section style={{
        position: 'relative', padding: '6rem 1.5rem 4rem',
        borderBottom: '1px solid rgba(0,229,255,0.1)', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/apex-jaguar.webp')`,
          backgroundSize: 'cover', backgroundPosition: 'center top',
          opacity: 0.1,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,229,255,0.05) 0%, transparent 60%), #050507',
        }} />
        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="flex justify-center mb-6">
            <span className="apex-label">// Active Strikes</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(3rem, 7vw, 6rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.0, marginBottom: '1rem',
            }}>
            We Don&apos;t Pitch.<br />
            <span style={{ color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan-glow)' }}>We Ship.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '1.05rem',
              color: 'var(--text-muted)', maxWidth: 620, margin: '0 auto', lineHeight: 1.7,
            }}>
            Every project below is something we build and operate ourselves. From live businesses to products in testing and preparing for launch, each card shows where the work stands. The posts you read foretold these. The products you see are the prophecy made real.
          </motion.p>
        </div>
      </section>

      {/* ── THE MANIFESTO STRIP ───────────────────── */}
      <section style={{
        padding: '2rem 1.5rem',
        background: 'var(--apex-panel)',
        borderBottom: '1px solid rgba(212,148,26,0.15)',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', textAlign: 'center' }}>
          <p style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: 'clamp(1rem, 2vw, 1.35rem)', textTransform: 'uppercase',
            letterSpacing: '0.12em', color: 'var(--gold-bright)',
            textShadow: '0 0 20px var(--gold-glow)',
          }}>
            &ldquo;Most agencies sell you the pickaxes. We use the pickaxes to mine the gold ourselves.&rdquo;
          </p>
          <p style={{
            fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem',
            letterSpacing: '0.2em', color: 'var(--text-muted)', marginTop: '0.5rem',
          }}>
            — JGBL ANTIGRAVITY LAB // 30-DAY LINKEDIN CAMPAIGN, DAY 1
          </p>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ─────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-dark)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="text-center mb-14">
            <span className="apex-label" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>// Flagship Operations</span>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', marginTop: '1rem',
            }}>
              The <span style={{ color: 'var(--cyan)', textShadow: '0 0 20px var(--cyan-glow)' }}>Anchor Assets</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featured.map((project, i) => (
              <motion.div key={project.code}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="apex-card"
                style={{
                  overflow: 'hidden', padding: 0,
                  borderColor: project.accent === 'gold' ? 'rgba(212,148,26,0.3)' : undefined,
                }}>
                {/* Image */}
                <div style={{ position: 'relative', aspectRatio: '16/8', overflow: 'hidden' }}>
                  {project.code === 'LAB-15' ? <FoodflixPlayArt /> : <>
                    <Image src={project.image} alt={project.name} fill className="object-cover"
                      style={{ filter: 'brightness(0.8) saturate(1.15)' }} />
                    <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to bottom, transparent 50%, var(--apex-panel) 100%)',
                    }} />
                  </>}
                  <div style={{
                    position: 'absolute', top: 12, right: 12,
                    padding: '0.25rem 0.75rem',
                    background: 'rgba(5,5,7,0.85)',
                    border: `1px solid ${STATUS_COLORS[project.status] ?? '#00E5FF'}`,
                    fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                    letterSpacing: '0.15em', color: STATUS_COLORS[project.status] ?? '#00E5FF',
                    textTransform: 'uppercase',
                  }}>
                    ● {project.status}
                  </div>
                </div>
                <div style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                      letterSpacing: '0.2em', color: 'var(--text-muted)' }}>{project.code}</span>
                    <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                      letterSpacing: '0.15em',
                      color: project.accent === 'gold' ? 'var(--gold)' : 'rgba(0,229,255,0.6)',
                      padding: '0.1rem 0.5rem',
                      border: `1px solid ${project.accent === 'gold' ? 'rgba(212,148,26,0.3)' : 'rgba(0,229,255,0.2)'}`,
                    }}>{project.category}</span>
                  </div>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textTransform: 'uppercase',
                    letterSpacing: '0.02em', color: 'var(--text-primary)',
                    lineHeight: 1.05, marginBottom: '0.4rem',
                  }}>{project.name}</h3>
                  <p style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.9rem',
                    textTransform: 'uppercase', letterSpacing: '0.1em',
                    color: project.accent === 'gold' ? 'var(--gold)' : 'var(--cyan)',
                    marginBottom: '1rem',
                  }}>{project.tagline}</p>
                  <p style={{
                    fontFamily: "'Barlow', sans-serif", fontSize: '0.925rem',
                    color: 'var(--text-muted)', lineHeight: 1.7,
                  }}>{project.description}</p>
                  <ProjectLinks project={project} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ALL ACTIVE OPERATIONS ─────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--apex-black)', borderTop: '1px solid rgba(0,229,255,0.08)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="text-center mb-14">
            <span className="apex-label" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>// Full Strike Portfolio</span>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', marginTop: '1rem',
            }}>
              Every <span style={{ color: 'var(--gold-bright)', textShadow: '0 0 20px var(--gold-glow)' }}>Active Operation</span>
            </h2>
            <p style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '0.95rem',
              color: 'var(--text-muted)', maxWidth: 560, margin: '1rem auto 0', lineHeight: 1.65,
            }}>
              We build what we sell. We sell what we use. Explore our live operations and the products we are testing and preparing to launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((project, i) => (
              <motion.div key={project.code}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
                className="apex-card"
                style={{
                  padding: 0, overflow: 'hidden',
                  borderColor: project.accent === 'gold' ? 'rgba(212,148,26,0.25)' : undefined,
                }}>
                <div style={{ position: 'relative', aspectRatio: '16/7', overflow: 'hidden' }}>
                  <Image src={project.image} alt={project.name} fill className="object-cover"
                    style={{ filter: 'brightness(0.75) saturate(1.1)' }} />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to bottom, transparent 40%, var(--apex-panel) 100%)',
                  }} />
                </div>
                <div style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.55rem',
                        letterSpacing: '0.2em', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                        {project.code} // {project.vertical}
                      </div>
                      <span style={{
                        fontFamily: "'Share Tech Mono', monospace", fontSize: '0.58rem',
                        letterSpacing: '0.12em',
                        color: project.accent === 'gold' ? 'var(--gold)' : 'rgba(0,229,255,0.7)',
                        padding: '0.15rem 0.45rem',
                        border: `1px solid ${project.accent === 'gold' ? 'rgba(212,148,26,0.25)' : 'rgba(0,229,255,0.2)'}`,
                      }}>
                        {project.category}
                      </span>
                    </div>
                    <div style={{
                      padding: '0.2rem 0.5rem',
                      border: `1px solid ${STATUS_COLORS[project.status] ?? '#4A5568'}`,
                      fontFamily: "'Share Tech Mono', monospace", fontSize: '0.52rem',
                      letterSpacing: '0.12em', color: STATUS_COLORS[project.status] ?? '#4A5568',
                      whiteSpace: 'nowrap', flexShrink: 0,
                    }}>
                      ● {project.status}
                    </div>
                  </div>

                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                    fontSize: '1.35rem', textTransform: 'uppercase', letterSpacing: '0.03em',
                    color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: '0.35rem',
                  }}>{project.name}</h3>

                  <p style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.78rem',
                    textTransform: 'uppercase', letterSpacing: '0.1em',
                    color: project.accent === 'gold' ? 'var(--gold)' : 'var(--cyan)',
                    marginBottom: '0.85rem',
                  }}>{project.tagline}</p>

                  <p style={{
                    fontFamily: "'Barlow', sans-serif", fontSize: '0.865rem',
                    color: 'var(--text-muted)', lineHeight: 1.65,
                  }}>{project.description}</p>
                  <ProjectLinks project={project} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING ───────────────────────────────── */}
      <section style={{
        padding: '5rem 1.5rem',
        background: 'var(--apex-panel)',
        borderTop: '1px solid rgba(0,229,255,0.1)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(0,229,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="apex-label" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>// The Record Speaks</span>
            <h2 style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3.5rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.05, margin: '1rem 0 1.5rem',
            }}>
              We Didn&apos;t Wish This Into Existence.<br />
              <span style={{ color: 'var(--gold-bright)', textShadow: '0 0 20px var(--gold-glow)' }}>
                We Consult. We Build. We Deliver.
              </span>
            </h2>
            <p style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '1.05rem',
              color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2.5rem',
            }}>
              Every post was a declaration — not a wish, not a mood board, not a vision. A timestamp on a war plan. The past posts foretold the actions that followed. The present posts are the manifestation of what was declared, made real through the ether. We design our products. We deploy our products. We operate on our products. That is why — without caveat, without apology — we can say: <strong style={{ color: 'var(--text-primary)', fontWeight: 700 }}>We eat what we kill.</strong>
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-gold">
                Initiate Contact <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-apex">
                View Operations <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
