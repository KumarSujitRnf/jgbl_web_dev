import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Create admin user (default test account)
  const hashedPassword = await bcrypt.hash('johndoe123', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
    },
  });
  console.log('✓ Admin user created:', adminUser.email);

  // Create sample blog posts
  const blogPosts = [
    {
      title: 'How AI is Transforming Business Operations',
      slug: 'ai-transforming-business-operations',
      excerpt:
        'Discover how artificial intelligence is revolutionizing the way businesses operate, from workflow automation to predictive analytics.',
      content: `
        <h2>The AI Revolution in Business</h2>
        <p>Artificial Intelligence is no longer a futuristic concept—it's here, and it's transforming how businesses operate across all industries. From small startups to large enterprises, AI-driven solutions are becoming essential for staying competitive in today's fast-paced market.</p>
        
        <h3>Key Areas of Transformation</h3>
        <p><strong>1. Workflow Automation:</strong> AI-powered automation tools are eliminating repetitive tasks, allowing teams to focus on strategic initiatives. Businesses are seeing productivity increases of up to 40% in some departments.</p>
        
        <p><strong>2. Customer Service:</strong> Intelligent chatbots and virtual assistants are providing 24/7 customer support, handling thousands of inquiries simultaneously while maintaining high satisfaction rates.</p>
        
        <p><strong>3. Data Analysis:</strong> AI algorithms can process vast amounts of data in seconds, uncovering insights that would take humans weeks or months to discover.</p>
        
        <h3>Real-World Success Stories</h3>
        <p>We've helped numerous clients implement AI solutions that have dramatically improved their operations. One restaurant client saw a 45% increase in reservations after implementing our AI-powered booking system.</p>
        
        <p>Ready to explore how AI can transform your business? Contact JaxonGlobal today for a consultation.</p>
      `,
      featuredImage: '/operator-bg.png',
      author: 'JaxonGlobal Team',
      status: 'published',
      publishedAt: new Date('2024-11-15'),
      category: 'AI Solutions',
      tags: ['AI', 'Business', 'Automation', 'Technology'],
    },
    {
      title: '5 Digital Marketing Strategies for 2025',
      slug: 'digital-marketing-strategies-2025',
      excerpt:
        'Stay ahead of the curve with these essential digital marketing strategies that will dominate 2025 and beyond.',
      content: `
        <h2>The Future of Digital Marketing</h2>
        <p>As we move into 2025, digital marketing continues to evolve at a rapid pace. Here are the five strategies that will define success in the coming year.</p>
        
        <h3>1. AI-Powered Personalization</h3>
        <p>Generic marketing is dead. In 2025, successful brands will use AI to deliver hyper-personalized experiences to each customer, increasing engagement and conversion rates.</p>
        
        <h3>2. Video-First Content</h3>
        <p>Short-form video content continues to dominate social media. Platforms like TikTok, Instagram Reels, and YouTube Shorts are essential for reaching modern audiences.</p>
        
        <h3>3. Voice Search Optimization</h3>
        <p>With the rise of smart speakers and voice assistants, optimizing for voice search is no longer optional. Conversational keywords and local SEO are more important than ever.</p>
        
        <h3>4. Sustainable and Ethical Marketing</h3>
        <p>Consumers increasingly care about brand values. Transparency, sustainability, and ethical practices are becoming key differentiators in the market.</p>
        
        <h3>5. Community Building</h3>
        <p>Building authentic communities around your brand creates loyal customers who become advocates. Focus on engagement, not just follower counts.</p>
        
        <p>Need help implementing these strategies? JaxonGlobal specializes in cutting-edge digital marketing solutions.</p>
      `,
      featuredImage: '/operator-bg.png',
      author: 'JaxonGlobal Team',
      status: 'published',
      publishedAt: new Date('2024-11-20'),
      category: 'Digital Marketing',
      tags: ['Marketing', 'Strategy', 'Social Media', 'SEO'],
    },
    {
      title: 'The Ultimate Guide to Brand Identity',
      slug: 'ultimate-guide-brand-identity',
      excerpt:
        'Learn how to create a powerful brand identity that resonates with your target audience and stands out in a crowded marketplace.',
      content: `
        <h2>Building a Strong Brand Identity</h2>
        <p>Your brand identity is more than just a logo—it's the complete visual and emotional experience that customers associate with your business.</p>
        
        <h3>Core Elements of Brand Identity</h3>
        <p><strong>Logo Design:</strong> Your logo should be memorable, versatile, and reflective of your brand values. It needs to work across all mediums, from business cards to billboards.</p>
        
        <p><strong>Color Palette:</strong> Colors evoke emotions and associations. Choose colors that align with your brand personality and appeal to your target audience.</p>
        
        <p><strong>Typography:</strong> Fonts communicate personality. Select typefaces that complement your brand voice and are readable across all platforms.</p>
        
        <p><strong>Brand Voice:</strong> How you communicate is just as important as what you say. Develop a consistent voice that reflects your brand personality.</p>
        
        <h3>The Process</h3>
        <p>At JaxonGlobal, we follow a comprehensive process for developing brand identities:</p>
        <ol>
          <li>Discovery: Understanding your business, goals, and target audience</li>
          <li>Research: Analyzing competitors and market trends</li>
          <li>Strategy: Defining your brand positioning and messaging</li>
          <li>Design: Creating visual elements that bring your brand to life</li>
          <li>Guidelines: Documenting everything in a comprehensive brand book</li>
        </ol>
        
        <p>Ready to build a brand that stands out? Let's talk.</p>
      `,
      featuredImage: '/operator-bg.png',
      author: 'JaxonGlobal Team',
      status: 'published',
      publishedAt: new Date('2024-11-25'),
      category: 'Branding',
      tags: ['Branding', 'Design', 'Identity', 'Business'],
    },
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
    console.log('✓ Blog post created:', post.title);
  }

  console.log('\nDatabase seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
