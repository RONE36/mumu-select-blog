import { CATEGORIES, categoryName, tagName } from '../site.mjs';

export async function GET() {
  const modules = import.meta.glob('./articles/*.md', { eager: true });
  const articles = Object.values(modules).map((m) => {
    let body = '';
    try {
      body = typeof m.rawContent === 'function' ? m.rawContent() : '';
    } catch {}
    body = body
      .replace(/^---[\s\S]*?---/, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[#>*`_~|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      kind: 'article',
      title: m.frontmatter.title,
      url: m.url,
      description: m.frontmatter.description,
      category: categoryName(m.frontmatter.category),
      tags: (m.frontmatter.tags ?? []).map(tagName).join(' '),
      date: m.frontmatter.date,
      updated: m.frontmatter.updated ?? m.frontmatter.date,
      cover: m.frontmatter.cover ?? null,
      body,
    };
  });
  const categories = CATEGORIES.map((c) => ({
    kind: 'category',
    title: c.name,
    url: `/category/${c.slug}/`,
    description: c.description,
    category: 'カテゴリ',
    tags: '',
    date: '',
    updated: '',
    cover: null,
    body: c.description,
  }));
  return new Response(JSON.stringify([...categories, ...articles]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
