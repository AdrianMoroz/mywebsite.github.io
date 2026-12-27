import { hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { languages } from './locales.js';

const root = document.getElementById('app');
// Keep hydration consistent with the prerendered year, including after New Year.
const initialYear = Number(root.querySelector('.home__footer time')?.textContent) || undefined;
const locale = languages.find(({ code }) => code === document.documentElement.lang)?.code ?? 'en';
hydrateRoot(root, <App initialYear={initialYear} locale={locale} />);
