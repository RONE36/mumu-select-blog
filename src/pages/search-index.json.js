import { categoryName } from '../site.mjs';

export async function GET() {
  const modules = import.meta.glob('./articles/*.md', { eager: true });
  const items = Object.values(modules).map((m) => {
    let body = '';
    try {
      body = typeof m.rawContent === 'function' ? m.rawContent() : '';
    } catch {}
    body = body
      .replace(/^---[\s\S]*?---/, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[#>*`_~|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      title: m.frontmatter.title,
      url: m.url,
      description: m.frontmatter.description,
      category: categoryName(m.frontmatter.category),
      date: m.frontmatter.date,
      body,
    };
  });
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
