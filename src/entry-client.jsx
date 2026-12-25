import { hydrateRoot } from 'react-dom/client';
import App from './App.jsx';

const root = document.getElementById('app');
// Keep hydration consistent with the prerendered year, including after New Year.
const initialYear = Number(root.querySelector('.home__footer time')?.textContent) || undefined;
hydrateRoot(root, <App initialYear={initialYear} />);
