import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render } from '../.prerender/entry-server.js';
import { languages } from '../src/locales.js';
import { injectMarkup } from './html.js';

const dist = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist), 'utf8');

for (const { code, path } of languages) {
  const directory = new URL(path.slice(1), dist);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), injectMarkup(html, render(code), code));
}
