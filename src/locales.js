export const languages = [
  { code: 'en', name: 'English', path: '/', ogLocale: 'en_GB' },
  { code: 'pl', name: 'Polski', path: '/pl/', ogLocale: 'pl_PL' },
  { code: 'lt', name: 'Lietuvių', path: '/lt/', ogLocale: 'lt_LT' },
];

export const translations = {
  en: {
    language: 'Language',
    support: 'Buy me a coffee',
    greeting: 'Hello, internet',
    intro: 'A home for the things I build on the web. Pick a project below to try it.',
    projects: 'Projects',
    pause: 'Pause autoplay',
    start: 'Start autoplay',
    previous: 'Previous project',
    next: 'Next project',
    choose: 'Choose a project',
    carousel: 'carousel',
    slide: 'slide',
    position: (current, total) => `${current} of ${total}`,
    mapData: 'Map data:',
    footer: 'Footer',
    source: 'Website source',
    title: 'Adrian Moroz | Projects',
    description: 'Explore Adrian Moroz’s web and open-source projects, including a nature atlas, a browser game, a Rust accessibility utility, a private ingredient inspector and a Vilnius evacuation simulation.',
  },
  pl: {
    language: 'Język',
    support: 'Postaw mi kawę',
    greeting: 'Cześć, internecie!',
    intro: 'To miejsce na projekty, które tworzę w sieci. Wybierz jeden z poniższych, aby go wypróbować.',
    projects: 'Projekty',
    pause: 'Wstrzymaj automatyczne przewijanie',
    start: 'Włącz automatyczne przewijanie',
    previous: 'Poprzedni projekt',
    next: 'Następny projekt',
    choose: 'Wybierz projekt',
    carousel: 'karuzela',
    slide: 'slajd',
    position: (current, total) => `${current} z ${total}`,
    mapData: 'Dane mapy:',
    footer: 'Stopka',
    source: 'Kod źródłowy strony',
    title: 'Adrian Moroz | Projekty',
    description: 'Poznaj internetowe i otwartoźródłowe projekty Adriana Moroza: atlas przyrody, grę przeglądarkową, narzędzie dostępności w Rust, analizator składników dbający o prywatność oraz symulację ewakuacji Wilna.',
  },
  lt: {
    language: 'Kalba',
    support: 'Pavaišink kava',
    greeting: 'Labas, internete!',
    intro: 'Čia rasite mano kuriamus interneto projektus. Pasirinkite vieną iš jų ir išbandykite.',
    projects: 'Projektai',
    pause: 'Sustabdyti automatinį slinkimą',
    start: 'Įjungti automatinį slinkimą',
    previous: 'Ankstesnis projektas',
    next: 'Kitas projektas',
    choose: 'Pasirinkite projektą',
    carousel: 'karuselė',
    slide: 'skaidrė',
    position: (current, total) => `${current} iš ${total}`,
    mapData: 'Žemėlapio duomenys:',
    footer: 'Puslapio poraštė',
    source: 'Svetainės pirminis kodas',
    title: 'Adrian Moroz | Projektai',
    description: 'Atraskite Adrian Moroz interneto ir atvirojo kodo projektus: gamtos atlasą, naršyklinį žaidimą, „Rust“ prieinamumo įrankį, privatumą saugančią ingredientų tikrinimo programą ir Vilniaus evakuacijos simuliaciją.',
  },
};

export function getLocale(path = '/') {
  const segment = path.split(/[/?#]/)[1];
  return languages.find(({ code }) => code === segment)?.code ?? 'en';
}

export function localePath(code) {
  return languages.find((language) => language.code === code)?.path ?? '/';
}
