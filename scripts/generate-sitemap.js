/* eslint-disable no-console */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BASE_URL = 'https://stonesgallery.in';

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

const unique = (arr) => Array.from(new Set(arr));

function extractStaticRoutes() {
  const app = read('src/App.tsx');
  const routeRegex = /<Route\s+path=\"([^\"]+)\"/g;
  const routes = [];
  let m;
  while ((m = routeRegex.exec(app))) {
    const r = m[1];
    if (!r.includes(':') && !r.includes('*')) routes.push(r);
  }
  return unique(routes);
}

function extractSlugs(file, key = 'slug') {
  const src = read(file);
  const regex = new RegExp(`${key}\s*:\\s*[\"\']([^\"\']+)[\"\']`, 'g');
  const out = [];
  let m;
  while ((m = regex.exec(src))) out.push(m[1]);
  return unique(out);
}

function buildUrl(loc) {
  if (loc === '/') return `${BASE_URL}/`;
  const clean = loc.startsWith('/') ? loc : `/${loc}`;
  return `${BASE_URL}${clean}`;
}

function toUrlTag(loc, priority = '0.8', changefreq = 'weekly') {
  return `  <url>\n    <loc>${buildUrl(loc)}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}

function main() {
  const staticRoutes = extractStaticRoutes();
  const productSlugs = extractSlugs('src/data/products.ts');
  const blogSlugs = extractSlugs('src/data/blogPosts.ts');

  const urls = [];

  // Home first
  urls.push(toUrlTag('/', '1.0'));

  // Static routes
  staticRoutes
    .filter((r) => r !== '/')
    .forEach((r) => {
      const pr = r.startsWith('/services') ? '0.9' : '0.8';
      urls.push(toUrlTag(r, pr));
    });

  // Products
  productSlugs.forEach((slug) => urls.push(toUrlTag(`/product/${slug}`, '0.7')));

  // Blog
  urls.push(toUrlTag('/blog', '0.8'));
  blogSlugs.forEach((slug) => urls.push(toUrlTag(`/blog/${slug}`, '0.7')));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

  fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), xml, 'utf8');
  console.log(`Generated sitemap with ${urls.length} URLs.`);
}

main();
