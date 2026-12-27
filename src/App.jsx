import { useEffect, useState } from 'react';
import ProjectCarousel from './ProjectCarousel.jsx';
import { localizedProjects, rotationIntervalMs } from './projects.js';
import { languages, translations } from './locales.js';

function SiteFooter({ initialYear, copy }) {
  const [year, setYear] = useState(initialYear);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="home__footer">
      <small>© <time dateTime={String(year)}>{year}</time> Adrian Moroz.</small>
      <nav aria-label={copy.footer}>
        <a href="https://github.com/AdrianMoroz">GitHub</a>
        <a href="https://github.com/AdrianMoroz/mywebsite.github.io">{copy.source}</a>
      </nav>
    </footer>
  );
}

function LanguageSelector({ locale, copy }) {
  return (
    <nav className="home__languages" aria-label={copy.language}>
      {languages.map(({ code, name, path }) => (
        <a key={code} href={path} hrefLang={code} lang={code} aria-label={name}
          aria-current={code === locale ? 'page' : undefined}>
          {code.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}

export default function App({ initialYear = new Date().getFullYear(), locale = 'en' }) {
  const copy = translations[locale] ?? translations.en;
  return (
    <>
      <div className="home__topbar">
        <a className="home__support-link" href="https://paypal.me/adrianmoroz1999">
          {copy.support}
        </a>
        <LanguageSelector locale={locale} copy={copy} />
      </div>
      <main className="home__card">
        <header className="home__intro">
          <span className="label">{copy.greeting}</span>
          <h1>Adrian Moroz<span>.</span></h1>
          <p>{copy.intro}</p>
        </header>
        <ProjectCarousel projects={localizedProjects(locale)} intervalMs={rotationIntervalMs} copy={copy} />
      </main>
      <SiteFooter initialYear={initialYear} copy={copy} />
    </>
  );
}
