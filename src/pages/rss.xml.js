import { SITE, categoryName } from '../site.mjs';

const escapeXml = (s) => String(s ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

export async function GET({ site }) {
  const base = (site?.href ?? 'https://mumu-select.com/').replace(/\/$/, '');
  const modules = import.meta.glob('./articles/*.md', { eager: true });
  // 直近20件のみ配信（全件配信だと記事が増えるほどフィードが重くなるため）
  const posts = Object.values(modules).sort((a, b) => {
    const d = new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
    return d !== 0 ? d : (a.url < b.url ? -1 : 1);
  }).slice(0, 20);
  const imageTypes = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
  const items = posts.map((p) => {
    const link = `${base}${p.url.endsWith('/') ? p.url : `${p.url}/`}`;
    const cover = p.frontmatter.cover;
    const coverUrl = cover
      ? (/^https?:\/\//.test(cover) ? cover : `${base}${cover.startsWith('/') ? cover : `/${cover}`}`)
      : null;
    const coverType = coverUrl ? imageTypes[coverUrl.split('.').pop().toLowerCase()] : null;
    return [
      '    <item>',
      `      <title>${escapeXml(p.frontmatter.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${new Date(p.frontmatter.date).toUTCString()}</pubDate>`,
      `      <category>${escapeXml(categoryName(p.frontmatter.category))}</category>`,
      `      <description>${escapeXml(p.frontmatter.description)}</description>`,
      ...(coverUrl
        ? [`      <media:content url="${escapeXml(coverUrl)}" medium="image"${coverType ? ` type="${coverType}"` : ''} />`]
        : []),
      '    </item>',
    ].join('\n');
  }).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(SITE.name)}</title>
    <link>${base}/</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>ja</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
