import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LAB_LOG_INDEX, isForgottenFeasts } from '@/lib/lab-log-index';
import type { LabLogStory } from '@/lib/lab-log-stories';
import { FoodflixPlayArt } from '@/components/foodflix-play-art';
import styles from './lab-log-story.module.css';

type StorySummary = (typeof LAB_LOG_INDEX)[number];

export function LabLogArticle({ post, story }: { post: StorySummary; story: LabLogStory }) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/blog" className={styles.back}><ArrowLeft size={14} /> Back to the Lab Log</Link>
          <div className="apex-label">Lab Log / {post.category}</div>
          <h1>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>
          <div className={styles.meta}>
            <span>{post.author}</span>
            <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>
            <span>{post.readingTime}</span>
          </div>
        </div>
      </header>
      <div className={styles.body}>
        <div className={styles.hero}>
          {isForgottenFeasts(post.slug) ? <FoodflixPlayArt /> : <Image src={post.featuredImage} alt={post.imageAlt} fill sizes="(max-width: 800px) 100vw, 760px" className="object-cover" priority />}
        </div>
        <p className={styles.lead}>{story.lead}</p>
        {story.sections.map(section => (
          <section key={section.heading} className={styles.section}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <aside className={styles.takeaway}>{story.takeaway}</aside>
        <div className={styles.visit}>
          <h2>Explore the project</h2>
          <p>{story.status}</p>
          <div className={styles.links}>
            {story.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn-gold" aria-label={`${link.label} (opens in a new tab)`}>{link.label}<ArrowRight size={14} aria-hidden="true" /></a>)}
          </div>
        </div>
        <nav className={styles.related} aria-label="More Lab Log stories">
          <h2>More from the Lab</h2>
          {LAB_LOG_INDEX.filter(item => item.slug !== post.slug).map(item => (
            <Link key={item.slug} href={`/blog/${item.slug}`}><span>{item.title}</span><ArrowRight size={16} aria-hidden="true" /></Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
