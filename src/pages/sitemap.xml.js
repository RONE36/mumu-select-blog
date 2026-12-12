import { CATEGORIES, TAGS } from '../site.mjs';

export async function GET({ site }) {
  const base = (site?.href ?? 'https://mumu-select.com/').replace(/\/$/, '');
  const modules = import.meta.glob('./articles/*.md', { eager: true });
  const posts = Object.values(modules);
  const day = (value) => new Date(value).toISOString().slice(0, 10);
  const postDay = (p) => day(p.frontmatter.updated ?? p.frontmatter.date);
  // 配下記事の最新更新日（lastmod用）。記事がなければundefined
  const latestOf = (list) =>
    list.length > 0 ? list.map(postDay).sort().at(-1) : undefined;
  const allLatest = latestOf(posts);
  const infoLatest = latestOf(posts.filter((p) => p.frontmatter.category === 'info')) ?? allLatest;

  const urls = [
    { loc: `${base}/`, lastmod: allLatest },
    { loc: `${base}/articles/`, lastmod: allLatest },
    // 固定ページは内容の更新日を個別に持たないため、全記事の最新更新日を目安にする
    { loc: `${base}/about/`, lastmod: allLatest },
    { loc: `${base}/privacy/`, lastmod: allLatest },
    { loc: `${base}/news/`, lastmod: infoLatest },
    { loc: `${base}/policy/`, lastmod: allLatest },
    { loc: `${base}/contact/`, lastmod: allLatest },
    ...CATEGORIES.map((c) => ({
      loc: `${base}/category/${c.slug}/`,
      lastmod: latestOf(posts.filter((p) => p.frontmatter.category === c.slug)),
    })),
    { loc: `${base}/tags/`, lastmod: allLatest },
    // 記事が1本だけのタグページは薄いページになるためsitemapから外す（ページ自体は残す）
    ...TAGS.map((t) => ({
      tag: t,
      tagged: posts.filter((p) => (p.frontmatter.tags ?? []).includes(t.slug)),
    }))
      .filter(({ tagged }) => tagged.length >= 2)
      .map(({ tag, tagged }) => ({
        loc: `${base}/tags/${tag.slug}/`,
        lastmod: latestOf(tagged),
      })),
    ...posts.map((p) => ({
      loc: `${base}${p.url.endsWith('/') ? p.url : `${p.url}/`}`,
      lastmod: postDay(p),
    })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
