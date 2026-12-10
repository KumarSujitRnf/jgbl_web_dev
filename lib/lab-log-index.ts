// Local editorial stories ship with the site; creating them does not write to the CMS.
export const LAB_LOG_INDEX = [
  {
    id: 'foodflix-media-investigation-and-craft',
    slug: 'foodflix-media-investigation-and-craft',
    title: 'Foodflix Media: A Bigger Conversation About Food',
    excerpt: 'Investigation, culinary craft, technology, and play belong at the same table. Inside the thinking behind Foodflix Media and the distinct properties taking that idea forward.',
    featuredImage: '/foodflix-media-hero.jpg',
    imageAlt: 'Foodflix Media and its family of food properties',
    author: 'JGBL Antigravity Lab',
    publishedAt: '2026-09-16T12:00:00Z',
    category: 'Inside the Lab',
    readingTime: '3 min read',
  },
  {
    id: 'forgotten-feasts-every-mile-has-a-cost',
    slug: 'forgotten-feasts-every-mile-has-a-cost',
    title: 'Forgotten Feasts: The Game — Every Mile Has a Cost',
    excerpt: 'A caravan, four characters, and 22 waypoints. Foodflix Media’s Forgotten Feasts: The Game turns a journey along the Silk Road into a story about resources, judgment, and the people you choose to travel with.',
    featuredImage: '/forgotten-feasts/terrain-relief.jpg',
    imageAlt: 'Silk Road terrain from Forgotten Feasts: The Game',
    author: 'JGBL Antigravity Lab',
    publishedAt: '2026-09-16T12:00:00Z',
    category: 'Game Design',
    readingTime: '3 min read',
  },
  {
    id: 'fractured-food-follow-the-evidence',
    slug: 'fractured-food-follow-the-evidence',
    title: 'Fractured Food: Follow the Evidence Past the Label',
    excerpt: 'A package gives you a promise. An investigation asks what supports it. Fractured Food brings case files and public recall information into the same conversation.',
    featuredImage: '/fractured-food-hero.jpg',
    imageAlt: 'Fractured Food investigative bureau artwork',
    author: 'JGBL Antigravity Lab',
    publishedAt: '2026-09-16T12:00:00Z',
    category: 'Food & Accountability',
    readingTime: '3 min read',
  },
  {
    id: 'eduble-chefs-culinary-craft',
    slug: 'eduble-chefs-culinary-craft',
    title: 'Eduble Chefs: Culinary Craft for the Digital Generation',
    excerpt: 'The kitchen is where ideas meet heat, texture, and taste. Eduble Chefs is taking shape as a digital culinary experience built around that practice, with creativity at its center.',
    featuredImage: '/eduble-chefs-hero.png',
    imageAlt: 'Cooking tools, fresh ingredients, and a digital culinary interface',
    author: 'JGBL Antigravity Lab',
    publishedAt: '2026-09-16T12:00:00Z',
    category: 'Culinary Craft',
    readingTime: '3 min read',
  },
];

export function isForgottenFeasts(slug: string) {
  return slug === 'forgotten-feasts-every-mile-has-a-cost';
}
