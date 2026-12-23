export const rotationIntervalMs = 7_000;

export const projects = [
  {
    id: 'lietuvos-atlasas',
    title: 'Lietuvos atlasas',
    titleLanguage: 'lt',
    category: 'Nature atlas',
    description: 'Explore the Baltic Sea, Lithuania’s coast, and the Curonian Lagoon through stories and maps.',
    url: 'https://atlasas.adrianmoroz.lt/',
    linkLabel: 'Explore the atlas',
    cover: {
      src: '/assets/projects/lietuvos-atlasas.webp',
      width: 866,
      height: 499,
      alt: 'Illustration of a grey seal on a rock along the Baltic coast.',
    },
  },
  {
    id: 'the-last-disciple',
    title: 'The Last Disciple',
    category: 'Browser game',
    description: 'Sneak past guards and make your way to the summit in a martial arts stealth game made for a Halloween jam.',
    url: 'https://spooky.adrianmoroz.lt/',
    linkLabel: 'Play The Last Disciple',
    cover: {
      src: '/assets/projects/the-last-disciple.webp',
      width: 960,
      height: 480,
      alt: 'A guard and the player character in a stone courtyard from The Last Disciple.',
    },
  },
  {
    id: 'witcher1-combo-assist',
    title: 'Witcher 1 Combo Assist',
    category: 'Open-source accessibility',
    description: 'A native Rust utility for Windows that continues timed sword combos in The Witcher: Enhanced Edition without changing game files, damage or difficulty. Currently in alpha.',
    url: 'https://github.com/AdrianMoroz/witcher1-combo-assist',
    linkLabel: 'View on GitHub',
    cover: {
      src: '/assets/projects/witcher1-combo-assist.webp',
      width: 1200,
      height: 500,
      alt: 'Illustration of a computer mouse beside a miniature steel sword.',
    },
  },
];
