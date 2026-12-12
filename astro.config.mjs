// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync, readdirSync } from 'node:fs';
import { categoryName, coverThumb, coverSrcset } from './src/site.mjs';

// 記事内リンクカード用に、全記事のfrontmatterを読み込む
// 使い方（記事Markdown内）: <div class="link-card" data-slug="security-passkey"></div>
const articleMeta = {};
for (const file of readdirSync(new URL('./src/pages/articles/', import.meta.url))) {
  if (!file.endsWith('.md')) continue;
  const text = readFileSync(new URL(`./src/pages/articles/${file}`, import.meta.url), 'utf-8');
  const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const get = (key) => {
    const v = fm.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1]?.trim() ?? '';
    return v.replace(/^'(.*)'$/, '$1').replace(/^"(.*)"$/, '$1');
  };
  articleMeta[file.replace(/\.md$/, '')] = {
    title: get('title'), description: get('description'),
    category: get('category'), cover: get('cover'),
  };
}
// 本文画像の実寸を public/ 配下のファイルヘッダーから読む（PNG/JPEGのみ、失敗時は寸法なし）
const imageSizeCache = new Map();
function imageSize(src) {
  if (typeof src !== 'string' || !src.startsWith('/')) return null;
  if (imageSizeCache.has(src)) return imageSizeCache.get(src);
  let size = null;
  try {
    const buf = readFileSync(new URL(`./public${decodeURI(src)}`, import.meta.url));
    if (buf.length > 24 && buf.toString('ascii', 1, 4) === 'PNG') {
      size = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    } else if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) break;
        const marker = buf[i + 1];
        const len = buf.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          size = { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
          break;
        }
        i += 2 + len;
      }
    }
  } catch { /* ファイルが無ければ寸法なしのまま */ }
  imageSizeCache.set(src, size);
  return size;
}
const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
function buildLinkCard(slug) {
  const m = articleMeta[slug];
  if (!m) return null;
  const body = [
    el('span', { className: ['link-card-meta'] }, [text(categoryName(m.category))]),
    el('span', { className: ['link-card-title'] }, [text(m.title)]),
    el('span', { className: ['link-card-desc'] }, [text(m.description)]),
  ];
  return el('aside', { className: ['link-card'] }, [
    el('span', { className: ['link-card-label'] }, [text('🐾 あわせて読みたい')]),
    el('a', { className: ['link-card-main'], href: `/articles/${slug}/` }, [
      ...(m.cover ? [el('img', { src: coverThumb(m.cover), srcSet: coverSrcset(m.cover), sizes: '(max-width: 640px) 128px, 220px', alt: m.title, width: 1280, height: 670, loading: 'lazy', decoding: 'async' })] : []),
      el('span', { className: ['link-card-body'] }, body),
    ]),
  ]);
}

// 記事本文の画像は、画面に入る直前に読み込む（カバー画像はレイアウト側なので対象外）
function rehypeLazyImages() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = node.properties ?? {};
      if (!node.properties.loading) node.properties.loading = 'lazy';
      if (!node.properties.decoding) node.properties.decoding = 'async';
      // altが空なら title 属性で補う（本文画像は原則Markdown側でalt指定済み）
      if (!node.properties.alt && node.properties.title) node.properties.alt = node.properties.title;
      // 読み込み時のレイアウトずれ防止に実寸を指定する（CSS側は max-width:100%; height:auto）
      if (!node.properties.width || !node.properties.height) {
        const size = imageSize(node.properties.src);
        if (size) { node.properties.width = size.width; node.properties.height = size.height; }
      }
    }
    if (node.children) {
      // 表はスマホで横スクロールできるよう、枠で包む（包み済みの枠の中は再び包まない）
      const alreadyWrapped = node.type === 'element' && (node.properties?.className ?? []).includes('table-wrap');
      if (!alreadyWrapped) node.children = node.children.map((child) => {
        if (child.type === 'element' && child.tagName === 'table') {
          return { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [child] };
        }
        // <div class="link-card" data-slug="..."> を記事カードに置き換える
        if (child.type === 'element' && (child.properties?.className ?? []).includes('link-card') && child.properties?.dataSlug) {
          return buildLinkCard(child.properties.dataSlug) ?? child;
        }
        // 「note版はこちら: URL」の段落を、淡いオレンジのボックスに置き換える
        if (child.type === 'element' && child.tagName === 'p') {
          const flat = (child.children ?? []).map((c) => c.type === 'text' ? c.value : '').join('');
          const link = (child.children ?? []).find((c) => c.type === 'element' && c.tagName === 'a' && String(c.properties?.href ?? '').includes('note.com/'));
          if (flat.includes('note版はこちら') && link) {
            return el('aside', { className: ['note-link-box'] }, [
              el('p', { className: ['note-link-title'] }, [text('📝 note版もあります')]),
              el('p', { className: ['note-link-desc'] }, [text('この記事のnote版です。要約版とメンバー限定記事はnoteで公開しています。')]),
              el('p', { className: ['note-link-btns'] }, [
                el('a', { className: ['note-link-btn'], href: link.properties.href, target: '_blank', rel: 'noopener' }, [text('noteでこの記事を読む ↗')]),
              ]),
            ]);
          }
        }
        // Markdown内の生HTMLは raw ノードで届く
        if (child.type === 'raw') {
          const slug = child.value.match(/class="link-card" data-slug="([a-z0-9-]+)"/)?.[1];
          if (slug) return buildLinkCard(slug) ?? child;
        }
        return child;
      });
      node.children.forEach(walk);
    }
  };
  return (tree) => walk(tree);
}

// 無料段階のURL。独自ドメイン取得時はここを変更する。
export default defineConfig({
  site: 'https://mumu-select.com',
  markdown: {
    rehypePlugins: [rehypeLazyImages],
  },
});
