import { useEffect, useState } from 'react';
import ProjectCarousel from './ProjectCarousel.jsx';
import { projects, rotationIntervalMs } from './projects.js';

function SiteFooter({ initialYear }) {
  const [year, setYear] = useState(initialYear);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="home__footer">
      <small>© <time dateTime={String(year)}>{year}</time> Adrian Moroz.</small>
      <nav aria-label="Footer">
        <a href="https://github.com/AdrianMoroz">GitHub</a>
        <a href="https://github.com/AdrianMoroz/mywebsite.github.io">Website source</a>
      </nav>
    </footer>
  );
}

export default function App({ initialYear = new Date().getFullYear() }) {
  return (
    <>
      <a className="home__support-link" href="https://paypal.me/adrianmoroz1999">
        Buy me a coffee
      </a>
      <main className="home__card">
        <header className="home__intro">
          <span className="label">Hello, internet</span>
          <h1>Adrian Moroz<span>.</span></h1>
          <p>A home for the things I build on the web. Pick a project below to try it.</p>
        </header>
        <ProjectCarousel projects={projects} intervalMs={rotationIntervalMs} />
      </main>
      <SiteFooter initialYear={initialYear} />
    </>
  );
}
