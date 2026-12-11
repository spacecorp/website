export interface Category {
  id: string;
  title: string;
}

export interface AddonCommand {
  command: string;
  description: string;
}

export interface AddonExtension {
  title: string;
  description: string;
  curseforge?: string;
  wago?: string;
}

export interface AddonDetails {
  highlights: string[];
  howTo?: string;
  commands?: AddonCommand[];
  extensions?: AddonExtension[];
  note?: string;
  gameVersions: string[];
  curseforge: string;
  wago: string;
}

export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image?: string;
  /** Old slugs that should forward to this page. */
  aliases?: string[];
  addon?: AddonDetails;
  heroImage?: string;
  galleryImages?: {
    image: string;
    date?: Date;
    description?: string;
  }[];
  date?: string;
  featured?: boolean;
  hidden?: boolean;
  collaboration?: {
    name: string;
    web?: string;
  }[];
  featuredOn?: { web: string; platform: string; shortDescription: string }[];
  links?: {
    appleStore?: string;
    playStore?: string;
    web?: string;
    source?: string;
  };
}

export const categories: Category[] = [
  {
    id: '3d',
    title: '3D modeling',
  },
  {
    id: 'games',
    title: 'Games & add-ons',
  },
  {
    id: 'board-games',
    title: 'Board games',
  },
  {
    id: 'interactive',
    title: 'Interactive',
  },
  {
    id: 'print',
    title: 'Design & Identity',
  },
  {
    id: 'other',
    title: 'Other',
  },
];

export const projects: Project[] = [
  // 3D Category
  {
    id: 'everyday-t',
    category: '3d',
    title: 'Everyday T',
    description: '3D design and visualization for apparel concepts.',
    longDescription:
      'Everyday T represents our exploration into 3D design and visualization for modern apparel. This project showcases detailed modeling, realistic texturing, and conceptual design thinking applied to wearable fashion technology.',
    tags: ['3D', 'Design'],
    image: '/gallery/3d-1.svg',
    featured: true,
    date: new Date('February 2, 2026').toISOString(),
    links: {
      web: 'https://makerworld.com/en/models/2388736-everyday-t-led-lamp-kit-001',
    },
  },
  {
    id: 'music-studio-tools',
    category: '3d',
    title: 'Music studio tools',
    description: '3D models and visual concepts for audio production equipment.',
    longDescription:
      'A comprehensive collection of 3D models designed for audio production environments. This project demonstrates our capability in creating detailed visualizations of complex studio equipment and interfaces.',
    tags: ['3D', 'Audio', 'Tools'],
    image: '/gallery/3d-2.svg',
    links: {
      web: 'https://makerworld.com/en/collections/2643205-music-studio-accessories',
    },
  },

  // Games/Addons Category (World of Warcraft)
  {
    id: 'i-taunted',
    aliases: ['itaunted'],
    category: 'games',
    title: 'I Taunted',
    description:
      'A tiny taunt announcer for tanks: one raid chat line every time you or your pet taunt.',
    longDescription:
      'I Taunted tells your raid when you taunt. Whenever you or your pet pull a boss or add off someone, it posts one short line in raid chat with the raid marker of the target, so your co-tank and healers know straight away who should have aggro.',
    tags: ['World of Warcraft', 'Addon', 'Tanking', 'Raiding'],
    date: new Date('June 23, 2020').toISOString(),
    addon: {
      highlights: [
        'Announces class taunts, pet taunts and engineering trinkets',
        'Area taunts are only announced when they actually taunted something, with a short cooldown so chat stays readable',
        'Only speaks up in raids, so dungeons and the open world stay quiet',
        'Very lightweight and works without any setup',
      ],
      howTo:
        'Install it and you are done: the next time you taunt in a raid, your group will know. Use the slash command to switch it off for a night or reset it.',
      commands: [
        { command: '/itaunted on', description: 'Turn announcements on' },
        { command: '/itaunted off', description: 'Turn announcements off' },
        { command: '/itaunted reset', description: 'Reset the settings' },
      ],
      gameVersions: ['Retail', 'Classic (Era)', 'Classic TBC', 'MoP Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/i-taunted',
      wago: 'https://addons.wago.io/addons/i-taunted',
    },
  },
  {
    id: 'express-your-elf',
    category: 'games',
    title: 'Express Your Elf',
    description:
      'A button bar full of jokes, flirts, compliments and insults for roleplay and everyday chat.',
    longDescription:
      'Express Your Elf gives roleplayers and chatty players a line for every mood. Press Flirt, Joke, Compliment or Rude and you get a line that fits your race, class, faction and zone, ready to send. Nothing is ever posted by itself: you decide when to speak.',
    tags: ['World of Warcraft', 'Addon', 'Roleplay', 'Chat'],
    date: new Date('May 26, 2020').toISOString(),
    addon: {
      highlights: [
        'Close to a thousand jokes, flirts, pick-up lines, compliments, insults and emotes',
        'Lines that fit your race, class, faction and zone, plus seasonal lines for the holidays',
        'Running jokes that keep coming back, for the players who pay attention',
        'Cheekier lines are hidden until you switch them on yourself',
        'Plays nicely next to roleplay addons such as TRP3',
      ],
      howTo:
        'Type /eyelf to open the button bar, pick a mood and send the line when it suits the moment. You can hide the bar or move it out of the way at any time.',
      commands: [
        { command: '/eyelf', description: 'Open the button bar' },
        { command: '/eyelf show', description: 'Show the button bar' },
        { command: '/eyelf hide', description: 'Hide the button bar' },
        { command: '/eyelf reset', description: 'Reset its position and settings' },
      ],
      gameVersions: ['Retail', 'Classic (Era)', 'Classic TBC', 'MoP Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/express-your-elf',
      wago: 'https://addons.wago.io/addons/express-your-elf',
    },
  },
  {
    id: 'nurse-nancy',
    category: 'games',
    title: 'Nurse Nancy',
    description: 'A funny line for every resurrection, battle res and mass res you cast.',
    longDescription:
      'Nurse Nancy keeps healers company. Every time you bring someone back, she tells your party or raid with a witty line that fits the zone and the class and race of you and your target. Over three hundred lines, so wiping on the same boss stays fun a little longer.',
    tags: ['World of Warcraft', 'Addon', 'Healing', 'Chat'],
    date: new Date('April 23, 2020').toISOString(),
    addon: {
      highlights: [
        'More than 300 lines that change with zone, class and race',
        'Works with resurrection spells, battle res, mass res, trinkets and consumables',
        'Talks in party, raid or instance chat only',
        'Choose where she speaks: open world, party, raid, and separately for Raid Finder and Dungeon Finder',
      ],
      howTo:
        'Install it and resurrect someone. Nancy does the talking. Use the slash command if you want her to be quiet for a while.',
      commands: [
        { command: '/nn on', description: 'Turn the messages on' },
        { command: '/nn off', description: 'Turn the messages off' },
      ],
      gameVersions: ['Retail', 'Classic (Era)', 'MoP Classic', 'Titan Reforged', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/nurse-nancy',
      wago: 'https://addons.wago.io/addons/nurse-nancy',
    },
  },
  {
    id: 'divine-window',
    category: 'games',
    title: 'Divine Window',
    description:
      'Track your buffs, debuffs and cooldowns as pieces of a hand-drawn stained-glass window.',
    longDescription:
      'Divine Window turns aura tracking into art. Every buff, debuff or cooldown you follow is a piece of a stained-glass window that lights up when it is active, so one glance tells you what is running. Track up to 13 auras per window and pick a different window for each character and spec.',
    tags: ['World of Warcraft', 'Addon', 'UI', 'Artwork'],
    date: new Date('August 11, 2024').toISOString(),
    addon: {
      highlights: [
        'Track up to 13 buffs, debuffs or cooldowns in one window',
        'Show them as simply on or off, or with stacks, cooldown, duration or channeling',
        'Add spells by name or spell ID with a searchable list',
        'A different window per character and spec, and any class can use any window',
      ],
      howTo:
        'Divine Window needs at least one window pack to show something. Install Divine Window and a pack, type /dw config, choose a window for your character and fill its pieces with the spells you want to follow.',
      commands: [{ command: '/dw config', description: 'Open the settings' }],
      extensions: [
        {
          title: 'Paladin Windows',
          description: 'Three Paladin windows: Holy, Retribution and Protection.',
          curseforge: 'https://www.curseforge.com/wow/addons/divine-window-paladin',
          wago: 'https://addons.wago.io/addons/divine-window-paladin',
        },
        {
          title: 'Enemies Windows',
          description:
            "Famous Warcraft villains: Xal'atath, Sally Whitemane, Mr. Bigglesworth and one secret window.",
          curseforge: 'https://www.curseforge.com/wow/addons/divine-window-enemies',
          wago: 'https://addons.wago.io/addons/divine-window-enemies',
        },
      ],
      note: 'During combat on Retail, Blizzard hides some auras from addons, so those pieces cannot light up until combat ends.',
      gameVersions: ['Retail', 'Classic (Era)', 'Classic TBC', 'MoP Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/divine-window',
      wago: 'https://addons.wago.io/addons/divine-window',
    },
  },
  {
    id: 'the-wishing-table',
    category: 'games',
    title: 'The Wishing Table',
    description: 'Funny group announcements for your feasts, food tables, cauldrons and soulwells.',
    longDescription:
      'The Wishing Table lets your group know what you brought to the table. Put down a feast, a mage table, a cauldron or a soulwell and your party or raid gets a random, funny line, so everyone knows who to thank.',
    tags: ['World of Warcraft', 'Addon', 'Chat', 'Cooking'],
    date: new Date('December 2, 2024').toISOString(),
    addon: {
      highlights: [
        'Close to 180 lines that change with class, race, zone, time of day and time of year',
        'Feasts, food tables, mage tables, cauldrons, soulwells and other group goodies',
        'One message per table, only in party, raid or instance chat',
        'Stays quiet during boss fights, Mythic+ keys and PvP',
      ],
      howTo:
        'Install it and put down something tasty. Type /twt to see the options, for example to switch off a chat channel.',
      commands: [
        { command: '/twt', description: 'Show the commands and settings' },
        { command: '/twt reset', description: 'Reset the settings' },
      ],
      gameVersions: ['Retail', 'Classic (Era)', 'Classic TBC', 'MoP Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/the-wishing-table',
      wago: 'https://addons.wago.io/addons/the-wishing-table',
    },
  },
  {
    id: 'afk-answering-machine',
    category: 'games',
    title: 'AFK Answering Machine',
    description: 'A funny automatic reply for everyone who whispers you while you are away.',
    longDescription:
      'AFK Answering Machine picks up when you cannot. While you are away from your keyboard, anyone who whispers you gets a funny voicemail-style reply that fits your class, race and faction, so they know you will get back to them.',
    tags: ['World of Warcraft', 'Addon', 'Chat', 'Fun'],
    date: new Date('April 23, 2023').toISOString(),
    addon: {
      highlights: [
        'Random answering machine messages that fit your class, race and faction',
        'Replies by itself while you are away',
        'Switch the answering machine on or off whenever you like',
      ],
      howTo:
        'Install it and go make a cup of tea. Type /afkam to open the settings and switch the answering machine on or off.',
      commands: [{ command: '/afkam', description: 'Open the settings' }],
      gameVersions: ['Retail', 'Classic versions', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/afk-answering-machine',
      wago: 'https://addons.wago.io/addons/afk-answering-machine',
    },
  },

  // Board Games Category (Carcassone Expansions)
  {
    id: 'the-ritualists',
    category: 'board-games',
    title: 'Pennautier: The Ritualists',
    description:
      'Carcassone expansion by Pennautier featuring ritual and ceremonial gameplay mechanics.',
    longDescription:
      'The Ritualists is a Carcassone expansion created under the Pennautier label, introducing ritual-based mechanics and ceremonial gameplay elements that add depth to the classic tile-laying game.',
    tags: ['Carcassone', 'Expansion', 'Pennautier'],
    image: '/gallery/carcassone-1.svg',
    date: new Date('June 22, 2024').toISOString(),
    links: {
      web: 'https://github.com/Pennautier/the-ritualists',
      source: 'https://github.com/Pennautier/the-ritualists',
    },
  },
  {
    id: 'magicians-charlatans',
    category: 'board-games',
    title: 'Pennautier: Magicians and Charlatans',
    description: 'Carcassone expansion by Pennautier introducing mystical and deceptive elements.',
    longDescription:
      'Magicians and Charlatans, a Pennautier expansion for Carcassone, introduces mystical themes and deceptive play mechanics, adding new layers of strategy to the beloved board game.',
    tags: ['Carcassone', 'Expansion', 'Pennautier'],
    image: '/gallery/carcassone-2.svg',
    date: new Date('August 31, 2026').toISOString(),
    hidden: true,
  },

  // Apps/Interactive/Web Category
  {
    id: 'chase-bliss-presets',
    category: 'interactive',
    title: 'Presets for Chase Bliss',
    description: 'Web tool for managing and organizing presets for Chase Bliss Audio gear.',
    longDescription:
      'Chase Bliss Presets is a web application that allows audio engineers and musicians to manage, organize, and share presets for Chase Bliss Audio equipment, streamlining the workflow for creative professionals.',
    tags: ['App', 'Midi', 'Hardware control'],
    image: '/gallery/app-1.svg',
    date: new Date('Januari 25, 2025').toISOString(),
    featured: true,
    collaboration: [{ name: 'Laurens Lamberts Software', web: 'https://www.laurenslamberts.nl/' }],
    links: {
      web: 'https://presetsforchasebliss.com/',
      appleStore: 'https://apps.apple.com/nl/app/presets-for-chase-bliss/id6742844431',
      playStore:
        'https://play.google.com/store/apps/details?id=com.laurenslamberts.chaseblisspresets',
    },
  },
  {
    id: 'gleamy',
    category: 'interactive',
    title: 'Gleamy',
    description: 'Interactive web application for creative expression and visual exploration.',
    longDescription:
      'Gleamy is an interactive web application designed for creative expression and visual exploration. It provides tools and features for artists and designers to experiment with digital media in innovative ways.',
    tags: ['Web App', 'Interactive'],
    image: '/gallery/app-2.svg',
    date: new Date('March 07, 2023').toISOString(),
    hidden: true,
  },
  {
    id: 'past',
    category: 'other',
    title: 'Past work',
    description: 'Past work worth showing',
    longDescription:
      'Past work that is worth of showing. This contains various projects of various clients or own work.',
    tags: ['Interactive', 'Identity', 'Design', 'Other'],
    image: '/gallery/app-x.svg',
    featured: false,
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectByAlias(alias: string): Project | undefined {
  return projects.find((project) => project.aliases?.includes(alias));
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function getProjectsByCategory(categoryId: string): Project[] {
  return projects.filter((project) => project.category === categoryId);
}
