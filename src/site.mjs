export const SITE = {
  name: 'ムームーセレクト',
  logoText: 'MUMU SELECT blog',
  description: 'AI活用・セキュリティ・株と資産管理の実践メモ',
  // トップのmeta description用（検索結果でカード文に置き換わらないよう80字以上にする）
  longDescription: '文系出身のITインフラエンジニアが、AI秘書Museの活用術、情報セキュリティ解説、株・資産管理の実践を記録するブログです。note連載の全文版を図付きで公開しています。',
  noteUrl: 'https://note.com/moomoo_select',
  membershipUrl: 'https://note.com/moomoo_select/membership',
  icon: '/images/profile-icon.png',
  lineStampsUrl: 'https://store.line.me/stickershop/author/6860372/ja',
  disclaimer: '当ブログは個人が運営するもので、特定の企業・団体とは関係ありません',
};

// 著者（運営者）の公開情報。構造化データ（Person）で使う。ブログで公開済みの範囲のみ
export const AUTHOR = {
  name: SITE.name,
  description: '文系（経済学部）出身のITインフラエンジニア。サーバー・ネットワークの仕事をしながらCCNAを勉強し、AI秘書との仕組みづくり、情報セキュリティ、株・資産管理の実践を記録しています。',
  jobTitle: 'ITインフラエンジニア',
  knowsAbout: ['AI活用', '情報セキュリティ', '株・資産管理', 'ネットワーク'],
  sameAs: [SITE.noteUrl, SITE.membershipUrl, SITE.lineStampsUrl],
};

// Person のJSON-LD。base は Astro.site の href（末尾スラッシュあり想定）
export function authorPersonLd(base) {
  const root = String(base).replace(/\/$/, '');
  return {
    '@type': 'Person',
    '@id': `${root}/about/#author`,
    name: AUTHOR.name,
    url: `${root}/about/`,
    image: `${root}${SITE.icon}`,
    description: AUTHOR.description,
    jobTitle: AUTHOR.jobTitle,
    knowsAbout: AUTHOR.knowsAbout,
    sameAs: AUTHOR.sameAs,
  };
}

export const CATEGORIES = [
  { slug: 'muse-tips', name: 'Muse活用術', description: 'AI秘書Museと分担して進める、副業と日常の仕組みづくり。' },
  { slug: 'security', name: '情報セキュリティ解説', description: 'ニュースで見かけるセキュリティの話題を、仕組みから分かりやすく。' },
  { slug: 'stocks-assets', name: '株・資産管理', description: '株のチェックや資産管理を、ルールを決めて続ける実践メモ。' },
  { slug: 'others', name: 'その他', description: '買ってよかったものなど、暮らしの記録をまとめます。' },
];

// ピックアップ: noteのスキ数Top3（2026-12-09 23:58時点の集計で選定。同数4件が2つあり、新しい方を採用）
export const PICKUP_SLUGS = ['self-intro', 'bestbuy-2026', 'stock-management-ai'];

export function formatDate(value) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

const EXTRA_CATEGORY_NAMES = { info: 'お知らせ' };

export function categoryName(slug) {
  const c = CATEGORIES.find((x) => x.slug === slug);
  if (c) return c.name;
  return EXTRA_CATEGORY_NAMES[slug] ?? slug;
}

// タグ（カテゴリをまたぐ切り口。記事のfrontmatterには slug の配列で書く）
export const TAGS = [
  { slug: 'muse', name: 'Muse' },
  { slug: 'ai-secretary', name: 'AI秘書' },
  { slug: 'automation', name: '定期実行' },
  { slug: 'study', name: '資格勉強' },
  { slug: 'job-change', name: '転職' },
  { slug: 'image-generation', name: '画像生成' },
  { slug: 'scam', name: '詐欺対策' },
  { slug: 'account-security', name: 'アカウントを守る' },
  { slug: 'password', name: 'パスワードと認証' },
  { slug: 'checklist', name: 'チェックポイント' },
  { slug: 'malware', name: 'マルウェア' },
  { slug: 'beginner', name: '初心者向け' },
  { slug: 'stocks', name: '株' },
  { slug: 'nisa', name: 'NISA・積立' },
  { slug: 'odd-lot', name: '単元未満株' },
  { slug: 'risk-management', name: 'リスク管理' },
  { slug: 'gadgets', name: '買ってよかったもの' },
  { slug: 'mugi', name: '愛犬むぎ' },
  { slug: 'blog', name: 'ブログのこと' },
];

export function tagName(slug) {
  return TAGS.find((t) => t.slug === slug)?.name ?? slug;
}

// 一覧カード用サムネイル（640px版）。カバーは /images/<slug>/cover.jpg 形式が前提で、
// 同じフォルダの cover-640.jpg を指す。記事ページのカバーとOGPは原寸のまま使う
export function coverThumb(cover) {
  return cover ? cover.replace(/cover\.jpg$/, 'cover-640.jpg') : cover;
}
export function coverSrcset(cover) {
  return cover ? `${coverThumb(cover)} 640w, ${cover} 1280w` : undefined;
}
// カード画像の表示幅（.card-thumb はPC300px、スマホは横いっぱい）
export const CARD_SIZES = '(max-width: 560px) calc(100vw - 72px), 300px';
