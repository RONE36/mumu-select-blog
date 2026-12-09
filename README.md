# mumu-select-blog

ムームーセレクトのブログ（Astro製）。Cloudflare Pages＋GitHub連携で公開する想定。

## 開発

```bash
npm install
npm run dev    # ローカル確認
npm run build  # dist/ に出力（Cloudflare Pagesのビルドコマンドと同じ）
```

## Cloudflare Pages のビルド設定

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

## 記事の追加

`src/pages/articles/` に Markdown を1ファイル追加するだけ。
frontmatter は既存記事（hello-mumu-select.md）をコピーして使う。

- category は `muse-tips` / `security` / `stocks-assets` のいずれか
- note版がある記事は `note_url` を入れると記事末尾にリンクが出る
