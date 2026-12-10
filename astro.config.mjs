// @ts-check
import { defineConfig } from 'astro/config';

// 記事本文の画像は、画面に入る直前に読み込む（カバー画像はレイアウト側なので対象外）
function rehypeLazyImages() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = node.properties ?? {};
      if (!node.properties.loading) node.properties.loading = 'lazy';
      if (!node.properties.decoding) node.properties.decoding = 'async';
    }
    if (node.children) {
      // 表はスマホで横スクロールできるよう、枠で包む（包み済みの枠の中は再び包まない）
      const alreadyWrapped = node.type === 'element' && (node.properties?.className ?? []).includes('table-wrap');
      if (!alreadyWrapped) node.children = node.children.map((child) =>
        child.type === 'element' && child.tagName === 'table'
          ? { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [child] }
          : child
      );
      node.children.forEach(walk);
    }
  };
  return (tree) => walk(tree);
}

// 無料段階のURL。独自ドメイン取得時はここを変更する。
export default defineConfig({
  site: 'https://mumu-select-blog.pages.dev',
  markdown: {
    rehypePlugins: [rehypeLazyImages],
  },
});
