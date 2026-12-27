import { languages, localePath, translations } from '../src/locales.js';

const outlet = '<!--app-html-->';
const siteUrl = 'https://adrianmoroz.lt';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function injectMarkup(html, markup, locale = 'en') {
  if (!html.includes(outlet)) throw new Error(`Missing ${outlet} in the homepage template.`);
  const copy = translations[locale];
  const url = siteUrl + localePath(locale);
  const language = languages.find(({ code }) => code === locale);
  const alternates = languages.map(({ code, path }) =>
    `  <link rel="alternate" hreflang="${code}" href="${siteUrl + path}">`
  ).concat(`  <link rel="alternate" hreflang="x-default" href="${siteUrl}/">`).join('\n');
  const openGraphLocales = [
    `  <meta property="og:locale" content="${language.ogLocale}">`,
    ...languages.filter(({ code }) => code !== locale).map(({ ogLocale }) =>
      `  <meta property="og:locale:alternate" content="${ogLocale}">`
    ),
  ].join('\n');
  const title = escapeHtml(copy.title);
  const description = escapeHtml(copy.description);

  const localized = html
    .replace(/<html lang="[^"]+">/, `<html lang="${locale}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g,
      (_, prefix) => `${prefix}${description}"`)
    .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*"/g,
      (_, prefix) => `${prefix}${title}"`)
    .replace(/<link rel="canonical" href="[^"]+">/, () =>
      `<link rel="canonical" href="${url}">\n${alternates}`)
    .replace(/<meta property="og:url" content="[^"]+">/, () =>
      `<meta property="og:url" content="${url}">\n${openGraphLocales}`);
  // Callback keeps dollar signs in rendered project copy literal.
  return localized.replace(outlet, () => markup);
}
