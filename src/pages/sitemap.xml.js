import { CATEGORIES, TAGS } from '../site.mjs';

export async function GET({ site }) {
  const base = (site?.href ?? 'https://mumu-select.com/').replace(/\/$/, '');
  const modules = import.meta.glob('./articles/*.md', { eager: true });
  const posts = Object.values(modules);
  const urls = [
    { loc: `${base}/` },
    { loc: `${base}/articles/` },
    { loc: `${base}/about/` },
    { loc: `${base}/privacy/` },
    { loc: `${base}/news/` },
    { loc: `${base}/policy/` },
    { loc: `${base}/contact/` },
    ...CATEGORIES.map((c) => ({ loc: `${base}/category/${c.slug}/` })),
    { loc: `${base}/tags/` },
    ...TAGS.filter((t) => posts.some((p) => (p.frontmatter.tags ?? []).includes(t.slug)))
      .map((t) => ({ loc: `${base}/tags/${t.slug}/` })),
    ...posts.map((p) => ({
      loc: `${base}${p.url.endsWith('/') ? p.url : `${p.url}/`}`,
      lastmod: new Date(p.frontmatter.updated ?? p.frontmatter.date).toISOString().slice(0, 10),
    })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
