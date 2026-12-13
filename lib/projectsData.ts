export interface Category {
  id: string;
  title: string;
}

export interface AddonImage {
  src: string;
  alt: string;
}

export interface AddonExtension {
  /** Page id of the extension on this site. */
  id?: string;
  title: string;
  description: string;
  curseforge?: string;
  wago?: string;
}

export interface AddonDetails {
  logo?: string;
  highlights: string[];
  gallery?: AddonImage[];
  extensions?: AddonExtension[];
  /** Page id of the addon this one extends. */
  parent?: string;
  note?: string;
  /** Older addon that is no longer updated and not covered by the addon license page. */
  legacy?: boolean;
  gameVersions: string[];
  curseforge: string;
  wago?: string;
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
  /** Square image shown next to the title. */
  logo?: string;
  highlights?: string[];
  gallery?: AddonImage[];
  galleryStyle?: 'landscape' | 'portrait';
  note?: string;
  /** Main call to action, shown as the first button in the sidebar. */
  cta?: { label: string; href: string };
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
    description:
      'A designer table lamp you print yourself, made for the Bambu Lab LED Lamp Kit 001.',
    longDescription:
      "Everyday T is a modern table lamp with a clean, Dutch-design silhouette and a warm, downward glow. Print it in translucent PETG for a soft, luminous shade, or go bold with bright PLA colours. It prints in one go, clicks together in minutes without tools or glue, and fits a minimalist living room just as well as a kid's bedroom.",
    tags: ['3D printing', 'Product design', 'Lighting'],
    image: '/media/everyday-t/everyday-t-1.webp',
    featured: true,
    date: new Date('February 12, 2026').toISOString(),
    logo: '/media/everyday-t/everyday-t-1.webp',
    highlights: [
      'A timeless table lamp for the Bambu Lab LED Lamp Kit 001',
      'Beginner-friendly, with ready-to-print profiles',
      'Clicks together in minutes, no tools, glue or sanding',
      'Glows beautifully in translucent PETG, or pops in bold PLA colours',
      'Free to download on MakerWorld',
    ],
    gallery: [
      { src: '/media/everyday-t/everyday-t-1.webp', alt: 'Everyday T table lamp in rose' },
      { src: '/media/everyday-t/everyday-t-2.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-3.webp', alt: 'Everyday T glowing in a living room' },
      { src: '/media/everyday-t/everyday-t-4.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-5.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-6.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-7.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-8.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-9.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-10.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-11.webp', alt: 'Everyday T lamp' },
      { src: '/media/everyday-t/everyday-t-12.webp', alt: 'Everyday T glowing red at night' },
    ],
    cta: {
      label: 'Download Everyday T on MakerWorld',
      href: 'https://makerworld.com/en/models/2388736-everyday-t-led-lamp-kit-001',
    },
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
    id: 'divine-window',
    category: 'games',
    title: 'Divine Window',
    description:
      'Your buffs, debuffs and cooldowns, reimagined as a glowing hand-drawn stained-glass window.',
    longDescription:
      'Divine Window turns aura tracking into art. Every buff, debuff or cooldown you care about becomes a piece of a hand-drawn stained-glass window that lights up the moment it is active. One glance tells you what is running, and your interface finally looks as epic as your character.',
    tags: ['World of Warcraft', 'Addon', 'UI', 'Artwork'],
    date: new Date('August 11, 2024').toISOString(),
    featured: true,
    image: '/addons/divine-window/sally-whitemane-fx.webp',
    addon: {
      logo: '/addons/divine-window/logo.webp',
      highlights: [
        'A buff, debuff and cooldown tracker that doubles as a piece of art',
        'Glass lights up, fades and counts down as your auras come and go',
        'Pick a different window for every character and specialization',
        'Any class can use any window, so style beats tradition',
        'Easy setup: search for a spell and drop it into a piece of glass',
      ],
      gallery: [
        {
          src: '/addons/divine-window/sally-whitemane-fx.webp',
          alt: 'Sally Whitemane stained-glass window fully lit up in game',
        },
        {
          src: '/addons/divine-window-paladin/holypaladin.webp',
          alt: 'Holy Paladin stained-glass window',
        },
        {
          src: '/addons/divine-window-enemies/xalatath.webp',
          alt: "Xal'atath stained-glass window",
        },
      ],
      extensions: [
        {
          id: 'divine-window-paladin',
          title: 'Divine Window: Paladin Windows',
          description: 'Holy, Retribution and Protection, each in its own radiant window.',
          curseforge: 'https://www.curseforge.com/wow/addons/divine-window-paladin',
          wago: 'https://addons.wago.io/addons/divine-window-paladin',
        },
        {
          id: 'divine-window-enemies',
          title: 'Divine Window: Enemies Windows',
          description: 'Famous Warcraft villains in glass, with a secret window to discover.',
          curseforge: 'https://www.curseforge.com/wow/addons/divine-window-enemies',
          wago: 'https://addons.wago.io/addons/divine-window-enemies',
        },
      ],
      note: 'Divine Window shows its art through window packs. Install it together with at least one pack, such as the Paladin or Enemies windows.',
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/divine-window',
      wago: 'https://addons.wago.io/addons/divine-window',
    },
  },
  {
    id: 'divine-window-paladin',
    category: 'games',
    title: 'Divine Window: Paladin Windows',
    description: 'Hand-drawn Holy, Retribution and Protection windows for Divine Window.',
    longDescription:
      'Bring the Light to your interface. This window pack adds three hand-drawn stained-glass Paladin windows to Divine Window, one for each specialization: serene Holy, fierce Retribution and steadfast Protection. Made for Paladins, but every class is welcome to wear them.',
    tags: ['World of Warcraft', 'Addon', 'Paladin', 'Artwork'],
    date: new Date('August 11, 2024').toISOString(),
    addon: {
      logo: '/addons/divine-window-paladin/logo.webp',
      highlights: [
        'Three windows: Holy, Retribution and Protection',
        'Hand-drawn stained glass that lights up with your auras',
        'Works with every class, not only Paladins',
      ],
      gallery: [
        { src: '/addons/divine-window-paladin/holypaladin.webp', alt: 'Holy Paladin window' },
        {
          src: '/addons/divine-window-paladin/divinewindow_paladin_retri.webp',
          alt: 'Retribution Paladin window',
        },
        { src: '/addons/divine-window-paladin/prot-pala.webp', alt: 'Protection Paladin window' },
      ],
      parent: 'divine-window',
      note: 'This is a window pack. It needs Divine Window to work.',
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/divine-window-paladin',
      wago: 'https://addons.wago.io/addons/divine-window-paladin',
    },
  },
  {
    id: 'divine-window-enemies',
    category: 'games',
    title: 'Divine Window: Enemies Windows',
    description: "Warcraft's most famous villains, captured in stained glass for Divine Window.",
    longDescription:
      "Who says the villains can't look divine? This window pack for Divine Window immortalises some of Warcraft's most memorable foes in hand-drawn stained glass, from Xal'atath and Sally Whitemane to Kel'Thuzad's beloved cat Mr. Bigglesworth. And there is a secret window waiting for those who go looking.",
    tags: ['World of Warcraft', 'Addon', 'Artwork', 'Lore'],
    date: new Date('August 11, 2024').toISOString(),
    addon: {
      logo: '/addons/divine-window-enemies/logo.webp',
      highlights: [
        "Xal'atath, Sally Whitemane and Mr. Bigglesworth in stained glass",
        'A hidden bonus window for the curious',
        'Works with every class and specialization',
      ],
      gallery: [
        { src: '/addons/divine-window-enemies/xalatath.webp', alt: "Xal'atath window" },
        { src: '/addons/divine-window-enemies/sallywhitemane.webp', alt: 'Sally Whitemane window' },
        { src: '/addons/divine-window-enemies/kt-kitty.webp', alt: 'Mr. Bigglesworth window' },
      ],
      parent: 'divine-window',
      note: 'This is a window pack. It needs Divine Window to work.',
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/divine-window-enemies',
      wago: 'https://addons.wago.io/addons/divine-window-enemies',
    },
  },
  {
    id: 'express-your-elf',
    category: 'games',
    title: 'Express Your Elf',
    description: 'One-click jokes, flirts, compliments and cheeky insults for roleplay and chat.',
    longDescription:
      'Never be lost for words again. Express Your Elf gives roleplayers and chatty adventurers a handy button bar full of jokes, flirts, compliments, gifts and playful insults that fit your race, class, faction and where you are in Azeroth. You stay in control: nothing is said until you decide it is the right moment.',
    tags: ['World of Warcraft', 'Addon', 'Roleplay', 'Chat'],
    date: new Date('May 26, 2020').toISOString(),
    addon: {
      logo: '/addons/express-your-elf/logo.webp',
      highlights: [
        'A huge library of jokes, pick-up lines, compliments and emotes',
        'Lines that match your character and your surroundings',
        'Running gags and seasonal surprises for regular players',
        'Cheekier content stays hidden until you choose to switch it on',
        'A compact button bar that you can tuck away whenever you like',
      ],
      gallery: [
        { src: '/addons/express-your-elf/express-your-elf-flirt.webp', alt: 'A flirt in action' },
        { src: '/addons/express-your-elf/express-your-elf-joke.webp', alt: 'A Paladin joke' },
        {
          src: '/addons/express-your-elf/express-your-elf-yoink-man.webp',
          alt: 'The Yoink Man running gag',
        },
        { src: '/addons/express-your-elf/express-your-elf-gift.webp', alt: 'Giving a gift' },
        {
          src: '/addons/express-your-elf/express-your-elf-collapse.webp',
          alt: 'The Express Your Elf button bar',
        },
      ],
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/express-your-elf',
      wago: 'https://addons.wago.io/addons/express-your-elf',
    },
  },
  {
    id: 'nurse-nancy',
    category: 'games',
    title: 'Nurse Nancy',
    description: 'A witty one-liner for every resurrection, battle res and mass res.',
    longDescription:
      'Wipes happen. Nurse Nancy makes getting back up a lot more fun. Every time you resurrect someone, she tells your group with a witty line that fits the moment, the place and the people involved. A small touch that turns corpse runs into laughs.',
    tags: ['World of Warcraft', 'Addon', 'Healing', 'Chat'],
    date: new Date('April 23, 2020').toISOString(),
    addon: {
      logo: '/addons/nurse-nancy/logo.webp',
      highlights: [
        'Funny resurrection messages that change with zone, class and race',
        'Works with resurrections, battle res and mass res',
        'Only talks to your party or raid, never to strangers',
        'Choose exactly where and when Nancy speaks up',
      ],
      gallery: [
        { src: '/addons/nurse-nancy/nurse-nancy-config.webp', alt: 'Nurse Nancy settings' },
      ],
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/nurse-nancy',
      wago: 'https://addons.wago.io/addons/nurse-nancy',
    },
  },
  {
    id: 'the-wishing-table',
    category: 'games',
    title: 'The Wishing Table',
    description: 'Funny group announcements for your feasts, food tables, cauldrons and soulwells.',
    longDescription:
      'Dinner is served! The Wishing Table lets your group know what you brought to the table. Drop a feast, a mage table, a cauldron or a soulwell and your party or raid gets a cheerful line, so everyone knows who to thank before the pull.',
    tags: ['World of Warcraft', 'Addon', 'Chat', 'Cooking'],
    date: new Date('December 2, 2024').toISOString(),
    addon: {
      logo: '/addons/the-wishing-table/logo.webp',
      highlights: [
        'Playful announcements for feasts, food tables, cauldrons and soulwells',
        'Lines that change with your character, location and the season',
        'Announces once per table, without spamming chat',
        'Stays quiet when it matters: boss fights, keys and PvP',
      ],
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/the-wishing-table',
      wago: 'https://addons.wago.io/addons/the-wishing-table',
    },
  },
  {
    id: 'afk-answering-machine',
    category: 'games',
    title: 'AFK Answering Machine',
    description: 'Funny voicemail-style replies for everyone who whispers you while you are away.',
    longDescription:
      'Stepped away for a snack? AFK Answering Machine picks up for you. Anyone who whispers you while you are away gets a funny voicemail-style reply that fits your character, so your friends are entertained instead of ignored.',
    tags: ['World of Warcraft', 'Addon', 'Chat', 'Fun'],
    date: new Date('April 23, 2023').toISOString(),
    addon: {
      logo: '/addons/afk-answering-machine/logo.webp',
      highlights: [
        'A fresh, funny away message every time',
        'Replies that fit your class, race and faction',
        'Works automatically as soon as you go AFK',
      ],
      gallery: [
        {
          src: '/addons/afk-answering-machine/afk-answering-machine-going-afk.webp',
          alt: 'An answering machine message when going AFK',
        },
      ],
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/afk-answering-machine',
      wago: 'https://addons.wago.io/addons/afk-answering-machine',
    },
  },
  {
    id: 'i-taunted',
    aliases: ['itaunted'],
    category: 'games',
    title: 'I Taunted',
    description: 'A lightweight taunt announcer that keeps your raid in the loop.',
    longDescription:
      'Tank swaps go smoother when everyone knows what just happened. I Taunted quietly tells your raid whenever you or your pet taunt, complete with the raid marker of your target, so your co-tank and healers can react in time. Install it and forget about it.',
    tags: ['World of Warcraft', 'Addon', 'Tanking', 'Raiding'],
    date: new Date('June 23, 2020').toISOString(),
    addon: {
      logo: '/addons/i-taunted/logo.webp',
      highlights: [
        'Clear taunt announcements for tanks and their pets',
        'Shows the raid marker of your target',
        'Smart about area taunts, so chat stays clean',
        'Only active in raids and needs no setup',
      ],
      gameVersions: ['Retail', 'Classic', 'Forever'],
      curseforge: 'https://www.curseforge.com/wow/addons/i-taunted',
      wago: 'https://addons.wago.io/addons/i-taunted',
    },
  },
  {
    id: 'master-commander',
    category: 'games',
    title: 'Master and Commander',
    description:
      'Our original Protection Paladin addon, and the first home of the stained-glass window.',
    longDescription:
      'Where it all began. Master and Commander was a toolkit for Protection Paladins, with handy announcements, macros and a live stats bar. Its "Holy window", a stained-glass frame that lit up as abilities became active, later grew into Divine Window. It is no longer updated, but it remains part of our story.',
    tags: ['World of Warcraft', 'Addon', 'Paladin', 'Classic'],
    date: new Date('December 29, 2008').toISOString(),
    addon: {
      legacy: true,
      highlights: [
        'Combat and tanking announcements for Paladins',
        'The original stained-glass "Holy window"',
        'Ready-made Paladin macros and a live stats bar',
      ],
      gallery: [
        {
          src: '/addons/master-commander/tanking.webp',
          alt: 'Master and Commander tanking options',
        },
        { src: '/addons/master-commander/holy.webp', alt: 'Master and Commander healing options' },
      ],
      gameVersions: ['Retail (no longer updated)'],
      curseforge: 'https://www.curseforge.com/wow/addons/master-commander',
    },
  },
  {
    id: 'wow-guild-armory',
    category: 'games',
    title: 'WoW Guild Armory',
    description: 'A classic web add-on that showed your guild roster on your own website.',
    longDescription:
      'Before guild websites were everywhere, WoW Guild Armory put your guild roster on your own site. It kept your member list up to date every day, with list and class views for your visitors. A piece of World of Warcraft web history that is no longer maintained.',
    tags: ['World of Warcraft', 'Website', 'Guilds', 'Classic'],
    addon: {
      legacy: true,
      highlights: [
        'Your guild roster on your own website',
        'Updated automatically every day',
        'List and class views for visitors',
      ],
      gameVersions: ['Website add-on (no longer updated)'],
      curseforge: 'https://www.curseforge.com/wow/addons/wow-guild-armory',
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
    aliases: ['presets-for-chase-bliss'],
    category: 'interactive',
    title: 'Presets for Chase Bliss',
    description:
      'Build, save and send presets for your Chase Bliss pedals over Bluetooth, from your phone.',
    longDescription:
      'Presets for Chase Bliss puts every Chase Bliss pedal in your pocket. Turn photorealistic knobs and switches, dial in your perfect tone, save it as a preset and send it straight to your pedal with a single tap. Explore what other players have created, share your own sounds and keep your whole collection organised, at your desk or on stage.',
    tags: ['App', 'MIDI', 'Hardware control', 'iOS', 'Android'],
    image: '/media/presets-for-chase-bliss/screen-1.webp',
    date: new Date('April 25, 2025').toISOString(),
    featured: true,
    logo: '/media/presets-for-chase-bliss/logo.webp',
    highlights: [
      'Send complete presets to your pedal over Bluetooth MIDI',
      'Live mode: every knob turn reaches your pedal in real time',
      'Photorealistic, interactive renderings of every Chase Bliss pedal',
      'A community library to discover and share presets',
      'Factory presets and pedal manuals right inside the app',
      'Your collection synced across devices, or backed up locally',
    ],
    gallery: [
      {
        src: '/media/presets-for-chase-bliss/screen-1.webp',
        alt: 'Your pedal collection on a shelf',
      },
      {
        src: '/media/presets-for-chase-bliss/screen-2.webp',
        alt: 'Presets for Chase Bliss screen',
      },
      {
        src: '/media/presets-for-chase-bliss/screen-3.webp',
        alt: 'Presets for Chase Bliss screen',
      },
      { src: '/media/presets-for-chase-bliss/screen-4.webp', alt: 'Dip switch settings' },
      {
        src: '/media/presets-for-chase-bliss/screen-5.webp',
        alt: 'Presets for Chase Bliss screen',
      },
      {
        src: '/media/presets-for-chase-bliss/screen-6.webp',
        alt: 'Presets for Chase Bliss screen',
      },
    ],
    galleryStyle: 'portrait',
    note: 'Presets for Chase Bliss is an unofficial, fan-made app. It is not affiliated with or endorsed by Chase Bliss.',
    cta: {
      label: 'Visit presetsforchasebliss.com',
      href: 'https://presetsforchasebliss.com/',
    },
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
