import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

// The same pages must work from main:/ on GitHub Pages and from file:// on disk.
const read = file => readFileSync('dist/' + file, 'utf8');
const relativeAssets = (css, prefix) => css.replace(/url\((["']?)\/_astro\//g, 'url($1' + prefix);

mkdirSync('_astro', { recursive: true });
for (const name of readdirSync('dist/_astro')) {
  const file = '_astro/' + name;
  if (name.endsWith('.css')) writeFileSync(file, relativeAssets(read(file), './'));
  else copyFileSync('dist/' + file, file);
}
copyFileSync('node_modules/@fontsource-variable/inter/LICENSE', '_astro/Inter-LICENSE.txt');

for (const file of readdirSync('dist')) {
  if (file.endsWith('.html')) {
    const html = read(file)
      .replaceAll('href="/"', 'href="./index.html"')
      .replaceAll('content="0; url=/"', 'content="0; url=./index.html"')
      .replace(/\b(href|src)="\/(?!\/)/g, '$1="./');
    writeFileSync(file, relativeAssets(html, './_astro/'));
  } else if (file === 'favicon.svg' || file === 'robots.txt' || /^sitemap-.+\.xml$/.test(file)) {
    copyFileSync('dist/' + file, file);
  }
}
if (existsSync('dist/files')) cpSync('dist/files', 'files', { recursive: true });
