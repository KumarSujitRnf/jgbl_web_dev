export type LabLogStory = {
  lead: string;
  sections: { heading: string; paragraphs: string[] }[];
  takeaway: string;
  status: string;
  links: { label: string; href: string }[];
};

export const LAB_LOG_STORIES: Record<string, LabLogStory> = {
  'foodflix-media-investigation-and-craft': {
    lead: 'Food can carry a family memory, a business model, a question about trust, and a reason to gather. Foodflix Media begins with that range. We want to give each part of the conversation enough room to become something worth returning to.',
    sections: [
      {
        heading: 'Follow the question',
        paragraphs: [
          'A story about an ingredient can start with a label and end in a kitchen. Where did it come from? What does the producer claim? What happens when you cook with it? Those questions are connected, but answering them well calls for different kinds of work.',
          'That is the thinking behind Foodflix Media. Investigation brings scrutiny. Culinary craft brings attention to ingredients and technique. Technology helps turn an idea into something people can use. Games invite an audience to step inside a story and make choices of their own.',
          'For the Antigravity Lab, the challenge is to give those experiences a shared purpose while allowing each one its own voice. A reader checking a recall notice needs a different experience from someone exploring a dish or choosing a caravan route.',
        ],
      },
      {
        heading: 'Give every property a clear job',
        paragraphs: [
          'Fractured Food takes on investigation and accountability. Its case files and Wire Room give the evidence a place to live, where readers can follow the subject beyond a headline.',
          'Eduble Chefs brings the conversation into culinary practice. Its direction is rooted in craft: understanding ingredients, exploring technique, and making room for creativity in the kitchen. As the platform approaches completion, that identity matters more than the temptation to describe every feature as a school or a course.',
          'FusiFood represents the food-technology side of the family. FoodFlix Play opens another door through interactive storytelling, with Foodflix Media’s Forgotten Feasts: The Game introducing a caravan journey along the Silk Road. Together, these properties give the parent company several ways to meet the same curious audience.',
        ],
      },
      {
        heading: 'Build the relationship between them',
        paragraphs: [
          'A collection of logos becomes useful when people understand why the pieces belong together. The design work begins with those relationships: what each property does, where a visitor should go next, and what they should expect when they arrive.',
          'That also means being clear about progress. Foodflix Media has a public home. Other parts of the family are at different stages, including the Forgotten Feasts: The Game preview and an Eduble Chefs platform that is nearly complete. A shared identity should make that easier to understand.',
          'The ambition is a food media company with depth: room to question what reaches the plate, appreciate the craft behind it, and explore the stories food carries. Each property contributes something specific to that larger conversation.',
        ],
      },
    ],
    takeaway: 'One shared curiosity. Distinct experiences with a clear purpose.',
    status: 'Foodflix Media has a live public site. Individual properties are at different stages of development.',
    links: [{ label: 'Explore Foodflix Media', href: 'https://foodflixmedia.com' }],
  },
  'forgotten-feasts-every-mile-has-a-cost': {
    lead: 'The map promises a destination. The journey asks what you are prepared to spend to reach it. Forgotten Feasts: The Game introduces a caravan crossing the Silk Road, where food, trade, and survival give every decision weight.',
    sections: [
      {
        heading: 'A route becomes a set of choices',
        paragraphs: [
          'The idea for Forgotten Feasts: The Game grew out of forgottenfeasts.com and the work of Craig “Burnie” Burns. The game is a Foodflix Media property within its FoodFlix Play division, inspired by Burnie’s original Forgotten Feasts property. Its place in the JaxonGlobal Lab Log reflects Christian’s role as a co-owner of Foodflix Media. This dispatch follows that creative step into interactive storytelling: the game’s setting, its design, and the choices it puts in the player’s hands.',
          'The game’s setting is spring 1336. Its public preview traces a route from Wuchang to Constantinople through 22 waypoints, presenting a journey of roughly 5,624 miles. Those are the coordinates of the experience being built: a long crossing with changing terrain and competing demands.',
          'A route on a screen is easy to admire. A route with a caravan attached asks harder questions. How much can you carry? What needs protecting? What happens when a promising shortcut puts supplies under pressure? The design opportunity is to make the distance felt through choices, rather than leave it as a number beside a progress bar.',
          'Food belongs at the center of that design. A caravan has to eat. Resources have to last. Trade and hospitality create opportunities, while the conditions of the journey limit what is possible. The player’s attention moves between the next stretch of road and the destination still far ahead.',
        ],
      },
      {
        heading: 'Choose the company you keep',
        paragraphs: [
          'The preview introduces four characters with different strengths. Li Wei, the lead merchant, brings an eye for trade. Rostam, the caravan master, knows the demands of the crossing. Kael, the guard captain, centers protection. Anya, the scribe, brings recipes, diplomacy, and the value of a record.',
          'Their roles make the journey personal. A decision about supplies can become a decision about whose judgment to trust. A commercial opportunity might look different to the person responsible for getting everyone through the next stretch safely.',
          'This is where a historical setting becomes useful to game design. It creates a world in which people, resources, and routes depend on one another. The game can invite curiosity about that world while remaining clear that its characters and mechanics belong to an interactive interpretation.',
        ],
      },
      {
        heading: 'An invitation to the caravan',
        paragraphs: [
          'Forgotten Feasts: The Game gives FoodFlix Play its own visual language: a terrain map, gold route markers, and illustrated characters. It connects to the wider Foodflix family through food and storytelling, while giving the games division an identity people can recognize immediately.',
          'The current public destination is a preview and an invitation to join the caravan. It introduces the route, the cast, and the premise; it should not be mistaken for an announcement that the complete game has launched.',
          'For the Lab, the next standard is simple: the finished experience has to make its choices matter. The map gets people interested. The relationships between those choices are what will give the journey a reason to stay with them.',
        ],
      },
    ],
    takeaway: 'A destination gives the journey direction. The choices give it a story.',
    status: 'The public site is a game preview with a caravan signup. A full-game release date is not announced here.',
    links: [
      { label: 'Discover Forgotten Feasts: The Game', href: 'https://forgotten-feasts-game.vercel.app/forgottenfeastsgame' },
      { label: 'Explore Burnie’s original Forgotten Feasts', href: 'https://forgottenfeasts.com' },
      { label: 'Explore FoodFlix Play', href: 'https://play.foodflixmedia.com' },
    ],
  },
  'fractured-food-follow-the-evidence': {
    lead: 'A food label has very little space and a great deal of work to do. It identifies, explains, reassures, and sells. Fractured Food starts with the questions that remain after the package has finished talking.',
    sections: [
      {
        heading: 'Make the trail visible',
        paragraphs: [
          'An investigation becomes useful when a reader can follow how it reached its conclusions. What is the source? What does that source establish? What remains unresolved? These questions should stay visible even when the subject is complicated or the presentation is dramatic.',
          'Fractured Food brings that ambition into food media through investigative case files and public recall information. Ingredients, supply chains, and regulatory gaps offer different entry points into the same larger question: how much of the system behind a product can the public actually see?',
          'The bureau identity gives the property a recognizable visual voice. The editorial responsibility is to make sure the evidence remains easy to find beneath that identity. A strong image can draw attention; a clear source lets a reader examine the substance.',
        ],
      },
      {
        heading: 'The Wire Room adds context',
        paragraphs: [
          'The public site describes a Wire Room drawing on FDA enforcement information and USDA Food Safety and Inspection Service recall notices. It also presents corporate histories and a class-action tracker as ways to examine events in context.',
          'Putting those materials near one another creates an important responsibility. A recall notice, a filed lawsuit, and an investigative conclusion are different kinds of information. A lawsuit records allegations; it does not establish them as proven. An older notice also needs its date and scope to remain visible.',
          'The useful reader experience lets a person move from a summary to the underlying record. That is a design principle as much as an editorial one: keep the origin of a claim, its timing, and the limits of what it says close to the claim itself.',
        ],
      },
      {
        heading: 'Give curiosity somewhere to go',
        paragraphs: [
          'A headline can start a conversation and still leave a reader without a next step. Fractured Food’s combination of case files and the Wire Room gives that curiosity a place to continue. A reader can explore a topic in depth or begin with a specific public notice.',
          'The connection to Foodflix Media extends the conversation further. Questions about ingredients and the food system can sit alongside culinary craft, technology, and storytelling without every property having to serve the same purpose.',
          'For the Lab, the work is to make serious material approachable and inspectable. The reader should be able to tell which details come from a source, which statements are analysis, and where uncertainty remains. That is the standard worth building around.',
        ],
      },
    ],
    takeaway: 'Make the question compelling. Make the evidence easy to follow.',
    status: 'The public Fractured Food site includes investigative case files and a Wire Room. Check the linked source records for current notices.',
    links: [
      { label: 'Explore Fractured Food', href: 'https://fracturedfood.com' },
      { label: 'Open the Wire Room', href: 'https://fracturedfood.com/bureau' },
    ],
  },
  'eduble-chefs-culinary-craft': {
    lead: 'A recipe can tell you what goes into the pan. Craft is the judgment you bring once it gets there: when to wait, when to turn down the heat, and when a dish needs something you cannot measure with a timer.',
    sections: [
      {
        heading: 'Start with the kitchen',
        paragraphs: [
          'Eduble Chefs is taking shape around the practice of cooking. Ingredients, technique, presentation, and curiosity belong together. A digital experience earns its place in that process when it helps a person return to the kitchen with a clearer idea of what to try.',
          'That is what we mean by culinary craft for the digital generation. The phrase leaves room for someone making a familiar family dish, someone exploring an unfamiliar ingredient, and someone thinking carefully about how a plate comes together.',
          'Eduble Chefs is a culinary media and software experience for personal exploration and skill building. It is not a school, college, or accredited institution. Its identity belongs to the food and the practice, with digital tools supporting both.',
        ],
      },
      {
        heading: 'Give the cook useful support',
        paragraphs: [
          'The platform’s direction includes an AI Sous Chef for questions about recipes, substitutions, scaling, and technique, alongside visual feedback on dishes. Those ideas are most interesting when they respond to a specific moment: an ingredient is missing, a sauce looks wrong, or the cook wants to understand why the result changed.',
          'Useful guidance begins with context. What is the person trying to make? What have they already done? What can they change next time? An answer that respects those details has a better chance of being useful than a generic display of culinary vocabulary.',
          'There are also limits a digital tool should acknowledge. A photograph can show presentation and visible details, but it cannot taste the dish or fully describe its texture. The cook’s own observations remain essential. Good tools make room for that judgment.',
        ],
      },
      {
        heading: 'Keep the craft at the center',
        paragraphs: [
          'As Eduble Chefs approaches completion, the goal is to keep its purpose clear across the site, the content, and the guidance people encounter. A visitor should understand what the experience offers without being led to expect an academic program or a credential.',
          'Within Foodflix Media, Eduble Chefs carries the culinary-practice side of the conversation. Fractured Food asks questions about the food system. Eduble Chefs makes room to explore ingredients and technique at the level of the dish. FoodFlix Play gives food stories another form through interactive worlds.',
          'The platform is still in development and nearly complete. This is a look at the direction of the work, rather than a claim that every planned feature is ready. The measure that matters is whether the experience helps someone approach cooking with more attention, confidence, and creativity.',
        ],
      },
    ],
    takeaway: 'The tools can be digital. The craft still happens in the kitchen.',
    status: 'Eduble Chefs is in development and nearly complete. This story describes the platform’s direction; feature availability may change before launch.',
    links: [{ label: 'Explore Eduble Chefs', href: 'https://edublechefs.com' }],
  },
};
