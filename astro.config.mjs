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
    (node.children ?? []).forEach(walk);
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
