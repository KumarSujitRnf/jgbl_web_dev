'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LAB_LOG_INDEX, isForgottenFeasts } from '@/lib/lab-log-index';
import { FoodflixPlayArt } from '@/components/foodflix-play-art';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage: string | null;
  author: string;
  publishedAt: string | null;
  category?: string;
}

// ── Static featured post (Rebellion vs. Revolution) ─────────────────────────
const LEGACY_POST = {
  id: 'rebellion-vs-revolution',
  title: 'Rebellion vs. Revolution: Why The Distinction Changes Everything',
  slug: 'rebellion-vs-revolution',
  excerpt: 'Most people use the words interchangeably. History tells us they\'re completely different animals — one is an act of defiance, the other is a total restructuring of power. Understanding the line between them is the difference between making noise and making history. The Antigravity Lab was built on the side of the latter.',
  featuredImage: '/mapuche-hero.png',
  author: 'JGBL Antigravity Lab',
  publishedAt: '2026-03-17',
  category: 'Doctrine',
};

const FEATURED_POST = LAB_LOG_INDEX[0];
const localSlugs = new Set([...LAB_LOG_INDEX.map(post => post.slug), LEGACY_POST.slug]);

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchPosts();
  }, [page]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/blog?status=published&page=${page}&limit=9`);
      const data = await response.json();
      setPosts(data?.posts || []);
      setTotalPages(data?.pagination?.totalPages || 1);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  // Local stories remain available even when the optional CMS feed is unavailable.
  const allPosts = [...(page === 1 ? [...LAB_LOG_INDEX, LEGACY_POST] : []), ...posts.filter(p => !localSlugs.has(p.slug))];

  return (
    <div style={{ background: 'var(--apex-black)', color: 'var(--text-primary)', minHeight: '100vh' }}>

      {/* ── PAGE HERO ─────────────────────────────── */}
      <section style={{
        position: 'relative', padding: '6rem 1.5rem 4rem',
        borderBottom: '1px solid rgba(0,229,255,0.1)', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/mapuche-hero.png')`,
          backgroundSize: 'cover', backgroundPosition: 'center top',
          opacity: 0.15,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(5,5,7,0.5) 0%, rgba(5,5,7,0.98) 100%)',
        }} />
        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="flex justify-center mb-6">
            <span className="apex-label">// Intelligence Dispatches</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
              fontSize: 'clamp(3rem, 7vw, 6rem)', textTransform: 'uppercase',
              letterSpacing: '0.02em', lineHeight: 1.0, marginBottom: '1rem',
            }}>
            The <span style={{ color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan-glow)' }}>Lab Log.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: "'Barlow', sans-serif", fontSize: '1.05rem',
              color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto', lineHeight: 1.7,
            }}>
            Doctrine, intelligence, and operational insights from inside the Antigravity Lab. No fluff. No filler. No noise.
          </motion.p>
        </div>
      </section>

      {/* ── FEATURED POST ─────────────────────────── */}
      <section style={{ padding: '4rem 1.5rem 2rem', background: 'var(--apex-dark)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="mb-6">
            <span className="apex-label">// Featured Dispatch</span>
          </div>
          <Link href={`/blog/${FEATURED_POST.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
              className="apex-card grid grid-cols-1 md:grid-cols-2"
              style={{ padding: 0, overflow: 'hidden' }}>
              {/* Image */}
              <div style={{ position: 'relative', overflow: 'hidden', minHeight: 240 }}>
                <Image src={FEATURED_POST.featuredImage} alt={FEATURED_POST.title}
                  fill className="object-cover"
                  style={{ filter: 'brightness(0.8) saturate(1.15)', transition: 'transform 0.5s' }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to right, transparent 60%, var(--apex-panel) 100%)',
                }} />
                <div style={{ position: 'absolute', top: 12, right: 12, width: 24, height: 24,
                  borderTop: '2px solid var(--cyan)', borderRight: '2px solid var(--cyan)' }} />
                <div style={{ position: 'absolute', bottom: 12, left: 12, width: 24, height: 24,
                  borderBottom: '2px solid var(--cyan)', borderLeft: '2px solid var(--cyan)' }} />
              </div>
              {/* Text */}
              <div className="p-6 sm:p-12">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <span style={{
                    fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                    letterSpacing: '0.15em', padding: '0.2rem 0.6rem',
                    border: '1px solid rgba(212,148,26,0.4)', color: 'var(--gold)',
                    background: 'rgba(212,148,26,0.05)',
                  }}>
                    {FEATURED_POST.category}
                  </span>
                  <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.58rem',
                    letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                    {new Date(FEATURED_POST.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                  </span>
                </div>
                <h2 style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', textTransform: 'uppercase',
                  letterSpacing: '0.02em', lineHeight: 1.1, marginBottom: '1rem',
                  color: 'var(--text-primary)',
                }}>
                  {FEATURED_POST.title}
                </h2>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.95rem',
                  color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                  {FEATURED_POST.excerpt}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem',
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                  fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--cyan)' }}>
                  Read Dispatch <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      {/* ── ALL DISPATCHES ────────────────────────── */}
      <section style={{ padding: '3rem 1.5rem 5rem', background: 'var(--apex-black)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="mb-8">
            <span className="apex-label">// All Dispatches</span>
          </div>

          {loading && allPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem',
              fontFamily: "'Share Tech Mono', monospace", fontSize: '0.7rem',
              letterSpacing: '0.2em', color: 'var(--text-muted)' }}>
              LOADING DISPATCHES...
            </div>
          ) : allPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem',
              fontFamily: "'Barlow', sans-serif", color: 'var(--text-muted)' }}>
              Dispatches incoming. Check back soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allPosts.map((post, i) => (
                <motion.div key={post.id}
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}>
                  <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                    <div className="apex-card" style={{ padding: 0, overflow: 'hidden', height: '100%' }}>
                      {/* Post image */}
                      {post.featuredImage ? (
                        <div style={{ position: 'relative', aspectRatio: '16/8', overflow: 'hidden' }}>
                          {isForgottenFeasts(post.slug) ? <FoodflixPlayArt /> : <><Image src={post.featuredImage} alt={post.title} fill className="object-cover"
                            style={{ filter: 'brightness(0.7) saturate(1.1)', transition: 'transform 0.4s' }} />
                          <div style={{
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(to bottom, transparent 50%, var(--apex-panel) 100%)',
                          }} /></>}
                        </div>
                      ) : (
                        <div style={{ aspectRatio: '16/8', background: 'var(--apex-panel)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontFamily: "'Share Tech Mono', monospace", fontSize: '0.6rem',
                          letterSpacing: '0.2em', color: 'rgba(0,229,255,0.3)' }}>
                          // DISPATCH
                        </div>
                      )}
                      <div style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem',
                          marginBottom: '0.75rem' }}>
                          <Clock size={11} color="rgba(0,229,255,0.5)" />
                          <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.58rem',
                            letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                            {post.publishedAt
                              ? new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
                              : 'INCOMING'}
                          </span>
                        </div>
                        <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
                          fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.03em',
                          lineHeight: 1.2, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                          {post.title}
                        </h3>
                        <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: '0.85rem',
                          color: 'var(--text-muted)', lineHeight: 1.6,
                          display: '-webkit-box', WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {post.excerpt}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',
              gap: '1rem', marginTop: '3rem' }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="btn-apex" style={{ opacity: page === 1 ? 0.4 : 1, cursor: page === 1 ? 'not-allowed' : 'pointer' }}>
                Previous
              </button>
              <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                {page} / {totalPages}
              </span>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="btn-apex" style={{ opacity: page === totalPages ? 0.4 : 1, cursor: page === totalPages ? 'not-allowed' : 'pointer' }}>
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
