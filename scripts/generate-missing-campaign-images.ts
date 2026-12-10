import fs from 'fs';
import path from 'path';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OUTPUT_DIR = '/Users/JGBLU/Library/CloudStorage/GoogleDrive-christian@jaxonglobal.com/My Drive/JGBL Antigravity Lab/JaxonGlobal SaaS/LinkedIn Campaign/images';

if (!OPENAI_API_KEY) {
  console.error('Missing OPENAI_API_KEY');
  process.exit(1);
}

const missingPosts = [
  { id: 0, concept: "A stylized image of a robotic arm forging a metal blade in a futuristic workshop, with the Trade GenieAI logo subtly integrated. High-tech, cinematic lighting, 4k." },
  { id: 1, concept: "A close-up of a stunning piece of AI-designed jewelry, shimmering with both digital and physical brilliance. The background is a blurred cityscape, suggesting exclusive access. Premium, luxurious, high-end photography." },
  { id: 2, concept: "A visually striking image of a complex data visualization overlaying a gourmet dish, representing the algorithmic analysis of flavors and ingredients. Cinematic molecular gastronomy, cyberpunk data overlay, hyper-realistic, 4k." },
  { id: 3, concept: "A panoramic view of a vast, intricately designed fictional world, with glowing blockchain nodes subtly embedded in the landscape. High fantasy meets blockchain technology, cinematic, epic scale, hyper-detailed." },
  { id: 4, concept: "A stylized image of a resilient community working together in a self-sufficient, sustainable environment, prepared for any challenge. Solar panels, vertical gardens, diverse people, hopeful resilience, cinematic lighting." },
  { id: 5, concept: "A dynamic image of a swarm of drones (representing videos) converging on a YouTube logo, symbolizing algorithmic dominance. Tech-focused, high energy, futuristic warfare of attention, 4k." },
  { id: 6, concept: "A powerful image of a diverse group of confident women over 50, standing shoulder-to-shoulder, radiating strength and experience. Editorial photography, empowering, sophisticated lighting, hyper-realistic." },
  { id: 7, concept: "A stark, minimalist image of a wolf silhouetted against a futuristic cityscape, embodying the Apex Operator's predatory instincts and relentless pursuit of dominance. Noir aesthetic, cyberpunk city, high contrast, 4k." },
  { id: 8, concept: "A futuristic cityscape under construction, with robots and AI systems working seamlessly together, symbolizing the JaxonGlobal vision of an autonomous economy. Architectural visualization, blue hour lighting, optimistic future." },
  { id: 9, concept: "A graphic depiction of a small business owner empowered by Trade GenieAI, standing confidently amidst a sea of corporate logos. Graphic novel style meets realism, empowering, high stakes, 4k." },
  { id: 10, concept: "A prestigious awards ceremony for Victorious Women, with a diverse group of women celebrating their achievements. Glitz and glamour, empowering, high-energy, cinematic." },
  { id: 11, concept: "The Apex Operator's war room, filled with futuristic technology and strategic displays, representing the command and control of the autonomous economy. High-tech, intense, strategic, 4k." },
  { id: 12, concept: "A collaborative workshop where creators are building the next generation of autonomous systems with JaxonGlobal. Innovation focus, teamwork, high-tech tools." },
  { id: 13, concept: "A Trade GenieAI enabled workshop where a tradesperson is working on a complex project with the help of an AI assistant. Precision, craftsmanship, high-tech support." },
  { id: 14, concept: "An AlejandraInDesign exhibition showcasing the most exclusive and innovative AI-designed jewelry. Luxury, art, high-end presentation." },
  { id: 15, concept: "A culinary competition where Eduble Chefs are pushing the boundaries of gastronomy with the help of AI. Intense, creative, high-stakes food art." },
  { id: 16, concept: "A Unohu Worldwide creative hub where artists and builders are collaborating on new worlds and stories. Vibrant, diverse, high-tech creativity." },
  { id: 17, concept: "A community resilience training session by Carrington Crisis, with people learning essential skills for a more secure future. Practical, empowering, focused." },
  { id: 18, concept: "A ThunderstrikeAI strategy session where creators are planning their next YouTube conquest. Data-driven, intense, goal-oriented." },
  { id: 19, concept: "A Victorious Women networking event, with women of all ages connecting and supporting each other. Warm, inclusive, empowering." },
  { id: 20, concept: "A visually appealing image of a variety of diverse and innovative dishes, representing the breadth and depth of the Eduble Chefs culinary discovery platform. Gourmet food photography, diverse cuisines, algorithmic grace." },
  { id: 21, concept: "A group of creators collaborating on a Unohu Worldwide universe, their faces illuminated by the glow of their screens, showcasing the power of decentralized storytelling. Focused intensity, collaborative creativity, tech-driven art." },
  { id: 22, concept: "An image of a family working together to build a sustainable garden, representing the importance of self-sufficiency and resilience in the face of potential disruptions. Warm lighting, earthy tones, multi-generational, hopeful." },
  { id: 23, concept: "A powerful image of a swarm of YouTube videos exploding across the screen, representing the impact and reach of the ThunderstrikeAI platform. Dynamic motion, digital explosion, attention conquest, high energy." },
  { id: 24, concept: "A diverse group of women over 50 mentoring younger women, representing the importance of mentorship and intergenerational collaboration. Professional setting, respectful, empowering, high-quality portraiture." },
  { id: 25, concept: "A silhouette of a figure standing at the edge of a precipice, gazing out at a vast and challenging landscape, embodying the Apex Operator's vision and determination. Majestic, lonely at the top, strategic overview." },
  { id: 26, concept: "A futuristic cityscape with autonomous vehicles and robots working seamlessly together, representing the JaxonGlobal vision of an efficient and sustainable autonomous economy. Clean lines, green energy, high-tech peacefulness." },
  { id: 27, concept: "Diverse tradespeople working with modern tools and technology, supported by the Trade GenieAI platform. Proud craftsmanship, cutting-edge tools, blue-collar empowerment." },
  { id: 28, concept: "A close-up shot of AI jewelry that blends the physical and digital seamlessly, with holographic elements. Macrophotography, premium luxury, glowing digital facets, 4k." }
];

interface Post {
  id: number;
  concept: string;
}

async function generateImage(post: Post) {
  const filename = `post_${post.id}_dalle.png`;
  const filepath = path.join(OUTPUT_DIR, filename);

  if (fs.existsSync(filepath)) {
    console.log(`Skipping ${filename}, already exists.`);
    return;
  }

  console.log(`Generating image for Post ${post.id}...`);
  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt: post.concept,
        n: 1,
        size: "1024x1024",
        quality: "hd"
      })
    });

    const data: any = await response.json();
    if (!response.ok) {
      console.error(`Error for Post ${post.id}:`, data.error);
      return;
    }

    const imageUrl = data.data[0].url;
    const imageResponse = await fetch(imageUrl);
    const buffer = await imageResponse.arrayBuffer();
    fs.writeFileSync(filepath, new Uint8Array(buffer));
    console.log(`Saved ${filename}`);
  } catch (error) {
    console.error(`Fetch error for Post ${post.id}:`, error);
  }
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  for (const post of missingPosts) {
    await generateImage(post);
    // Be mindful of rate limits, though DALL-E 3 is usually sequential anyway
  }
}

main();
