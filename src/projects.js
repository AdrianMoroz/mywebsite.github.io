export const rotationIntervalMs = 5_000;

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
  {
    id: 'ingredient-inspector',
    title: 'Ingredient Inspector',
    category: 'Privacy-first PWA · Prototype',
    description: 'Scan retail barcodes or read ingredient labels on your device against a personal watchlist. Online product lookup is not enabled yet.',
    url: 'https://ingredient-inspector.adrianmoroz1999.workers.dev/',
    linkLabel: 'Try Ingredient Inspector',
    cover: {
      src: '/assets/projects/ingredient-inspector.jpg',
      width: 552,
      height: 330,
      alt: 'Ingredient Inspector prototype showing barcode scanning, label OCR and watchlist tabs.',
    },
  },
  {
    id: 'vilnius-evac-sim',
    title: 'Vilnius Evac Sim',
    category: 'Interactive simulation · Prototype',
    description: 'Explore how road closures change the routes of 500 simulated agents across Vilnius. An educational hackathon prototype, not emergency guidance.',
    url: 'https://vilnius-evakuacija.alluringpin2.chatgpt.site/',
    linkLabel: 'Open the simulation',
    coverLayout: 'map',
    attribution: {
      label: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
    },
    cover: {
      src: '/assets/projects/vilnius-evac-sim.jpg',
      width: 1348,
      height: 926,
      alt: 'Vilnius evacuation simulation showing the city road network, simulated agents, and route controls.',
    },
  },
];

// Product names, destinations and image files are shared; only the descriptive
// text changes. Each translation is keyed by the stable project ID.
const projectTranslations = {
  pl: {
    'lietuvos-atlasas': {
      category: 'Atlas przyrody',
      description: 'Poznaj Morze Bałtyckie, wybrzeże Litwy i Zalew Kuroński dzięki opowieściom i mapom.',
      linkLabel: 'Odkryj atlas',
      alt: 'Ilustracja foki szarej na skale u wybrzeża Bałtyku.',
    },
    'the-last-disciple': {
      category: 'Gra przeglądarkowa',
      description: 'Przekradnij się obok strażników i dotrzyj na szczyt w skradance ze sztukami walki, stworzonej na halloweenowy game jam.',
      linkLabel: 'Zagraj w The Last Disciple',
      alt: 'Strażnik i postać gracza na kamiennym dziedzińcu w grze The Last Disciple.',
    },
    'witcher1-combo-assist': {
      category: 'Dostępność · Otwarty kod',
      description: 'Narzędzie dla Windows napisane w Rust, które pomaga kontynuować kombinacje ciosów mieczem w grze Wiedźmin: Edycja Rozszerzona, bez zmieniania plików gry, obrażeń ani poziomu trudności. Obecnie w wersji alfa.',
      linkLabel: 'Zobacz na GitHubie',
      alt: 'Ilustracja myszy komputerowej obok miniaturowego stalowego miecza.',
    },
    'ingredient-inspector': {
      category: 'PWA dbająca o prywatność · Prototyp',
      description: 'Skanuj kody kreskowe produktów lub odczytuj etykiety ze składem na swoim urządzeniu i porównuj je z własną listą obserwowanych składników. Wyszukiwanie produktów online nie jest jeszcze dostępne.',
      linkLabel: 'Wypróbuj Ingredient Inspector',
      alt: 'Prototyp Ingredient Inspector z zakładkami skanowania kodów, rozpoznawania tekstu etykiet i listy obserwowanych składników.',
    },
    'vilnius-evac-sim': {
      category: 'Interaktywna symulacja · Prototyp',
      description: 'Sprawdź, jak zamknięcia dróg zmieniają trasy 500 symulowanych uczestników ruchu w Wilnie. Edukacyjny prototyp z hackathonu, a nie instrukcja postępowania w sytuacji zagrożenia.',
      linkLabel: 'Otwórz symulację',
      alt: 'Symulacja ewakuacji Wilna z siecią dróg, symulowanymi uczestnikami ruchu i opcjami sterowania trasami.',
    },
  },
  lt: {
    'lietuvos-atlasas': {
      category: 'Gamtos atlasas',
      description: 'Pažinkite Baltijos jūrą, Lietuvos pajūrį ir Kuršių marias per pasakojimus ir žemėlapius.',
      linkLabel: 'Tyrinėti atlasą',
      alt: 'Pilkojo ruonio ant uolos Baltijos jūros pakrantėje iliustracija.',
    },
    'the-last-disciple': {
      category: 'Naršyklinis žaidimas',
      description: 'Nepastebėti prasmukite pro sargybinius ir pasiekite viršūnę kovos menų slaptumo žaidime, sukurtame Helovino žaidimų kūrimo renginiui.',
      linkLabel: 'Žaisti The Last Disciple',
      alt: 'Sargybinis ir žaidėjo veikėjas akmeniniame žaidimo The Last Disciple kieme.',
    },
    'witcher1-combo-assist': {
      category: 'Prieinamumas · Atvirasis kodas',
      description: '„Rust“ kalba sukurtas „Windows“ įrankis, padedantis tęsti laiku atliekamas kardo smūgių kombinacijas žaidime „The Witcher: Enhanced Edition“, nekeičiant žaidimo failų, žalos ar sudėtingumo. Šiuo metu – alfa versija.',
      linkLabel: 'Peržiūrėti GitHub',
      alt: 'Kompiuterio pelės šalia miniatiūrinio plieninio kardo iliustracija.',
    },
    'ingredient-inspector': {
      category: 'Privatumą sauganti PWA · Prototipas',
      description: 'Nuskaitykite prekių brūkšninius kodus arba sudedamųjų dalių etiketes savo įrenginyje ir palyginkite su asmeniniu stebimų ingredientų sąrašu. Internetinė produktų paieška dar nepasiekiama.',
      linkLabel: 'Išbandyti Ingredient Inspector',
      alt: 'Ingredient Inspector prototipas su brūkšninių kodų nuskaitymo, etikečių teksto atpažinimo ir stebimų ingredientų sąrašo kortelėmis.',
    },
    'vilnius-evac-sim': {
      category: 'Interaktyvi simuliacija · Prototipas',
      description: 'Sužinokite, kaip kelių uždarymas keičia 500 simuliuojamų eismo dalyvių maršrutus Vilniuje. Tai edukacinis hakatono prototipas, o ne nurodymai ekstremalioms situacijoms.',
      linkLabel: 'Atverti simuliaciją',
      alt: 'Vilniaus evakuacijos simuliacija, rodanti miesto kelių tinklą, simuliuojamus eismo dalyvius ir maršrutų valdymo parinktis.',
    },
  },
};

export function localizedProjects(locale) {
  return projects.map((project) => {
    const translation = projectTranslations[locale]?.[project.id];
    const titleLanguage = project.titleLanguage ?? 'en';
    if (!translation) return { ...project, titleLanguage };
    const { alt, ...copy } = translation;
    return { ...project, ...copy, titleLanguage, cover: { ...project.cover, alt } };
  });
}
