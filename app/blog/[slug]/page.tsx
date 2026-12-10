import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import { format } from 'date-fns';
import { prisma } from '@/lib/db';
import type { Metadata } from 'next';
import { LAB_LOG_INDEX } from '@/lib/lab-log-index';
import { LAB_LOG_STORIES } from '@/lib/lab-log-stories';
import { LabLogArticle } from '@/components/lab-log-story';



export const dynamic = 'force-static';

export async function generateStaticParams() {
  const localSlugs = LAB_LOG_INDEX.map(post => ({ slug: post.slug }));
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: 'published' },
      select: { slug: true },
    });

    return [...localSlugs, ...posts.filter(post => !LAB_LOG_STORIES[post.slug]).map((post: { slug: string }) => ({
      slug: post.slug,
    }))];
  } catch (error) {
    console.error('Error generating static params:', error);
    return localSlugs;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = LAB_LOG_INDEX.find(item => item.slug === params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | JaxonGlobal Lab Log`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article', publishedTime: post.publishedAt, authors: [post.author], images: [{ url: post.featuredImage, alt: post.imageAlt }] },
  };
}

async function getPost(slug: string) {
  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug, status: 'published' },
    });
    return post;
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  } finally {
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const localPost = LAB_LOG_INDEX.find(item => item.slug === params.slug);
  if (localPost) return <LabLogArticle post={localPost} story={LAB_LOG_STORIES[localPost.slug]} />;
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const formattedDate = post?.publishedAt
    ? format(new Date(post.publishedAt), 'MMMM dd, yyyy')
    : '';

  return (
    <article className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Blog
        </Link>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-8">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-2" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{formattedDate}</span>
          </div>
          {post?.category && (
            <div className="flex items-center">
              <Tag className="h-4 w-4 mr-2" />
              <span>{post.category}</span>
            </div>
          )}
        </div>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 bg-gray-200">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Excerpt */}
        <div className="text-xl text-gray-700 mb-8 pb-8 border-b border-gray-200">
          {post.excerpt}
        </div>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        {post?.tags && post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 p-8 bg-blue-50 rounded-lg text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-gray-600 mb-6">
            Let's discuss how our services can help you achieve your goals.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all shadow-lg"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </article>
  );
}
