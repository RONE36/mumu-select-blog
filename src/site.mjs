export const SITE = {
  name: 'ムームーセレクト',
  logoText: 'MUMU SELECT blog',
  description: 'AI活用・セキュリティ・株と資産管理の実践メモ',
  // トップのmeta description用（検索結果でカード文に置き換わらないよう80字以上にする）
  longDescription: '文系出身のITインフラエンジニアが、AI秘書Museの活用術、情報セキュリティ解説、株・資産管理の実践を記録するブログです。note連載の全文版を図付きで公開しています。',
  noteUrl: 'https://note.com/moomoo_select',
  membershipUrl: 'https://note.com/moomoo_select/membership',
  icon: '/images/profile-icon.png',
  // カバーなしページ（トップ・カテゴリ・固定ページ等）用の専用OGP画像（1280×670）
  ogImage: '/images/og-default.jpg',
  themeColor: '#4d3e37',
  blueskyUrl: 'https://bsky.app/profile/mumu-select.com',
  xUrl: 'https://x.com/mumu_selectblog',
  lineStampsUrl: 'https://store.line.me/stickershop/author/6860372/ja',
  disclaimer: '当ブログは個人が運営するもので、特定の企業・団体とは関係ありません',
};

// 著者（運営者）の公開情報。構造化データ（Person）で使う。ブログで公開済みの範囲のみ
export const AUTHOR = {
  name: SITE.name,
  description: '文系（経済学部）出身のITインフラエンジニア。サーバー・ネットワークの仕事をしながらCCNAを勉強し、AI秘書との仕組みづくり、情報セキュリティ、株・資産管理の実践を記録しています。',
  jobTitle: 'ITインフラエンジニア',
  knowsAbout: ['AI活用', '情報セキュリティ', '株・資産管理', 'ネットワーク'],
  sameAs: [SITE.noteUrl, SITE.membershipUrl, SITE.blueskyUrl, SITE.xUrl, SITE.lineStampsUrl],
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
  {
    slug: 'muse-tips',
    name: 'Muse活用術',
    description: 'AI秘書Museと分担して進める、副業と日常の仕組みづくり。',
    intro: 'AIエージェント「Muse」への頼み方、記憶や定期実行の活かし方、資格勉強や転職、ブログ運営への応用まで、実際に毎日使っている形をそのまま記録しています。初めての方は、まとめ記事から読むのがおすすめです。',
  },
  {
    slug: 'ai-guides',
    name: 'AI活用',
    description: '話題のAIの新機能やプラン、似たAI同士の違いを、使う人の視点で整理。',
    intro: 'ChatGPTやGemini、Flowなど、話題のAIサービスの新機能・仕様変更・アップデートの内容やプランの違い、似た機能を持つAI同士の比較を整理しています。実際に契約して使っているサービスについては、実画面と自分の作業への影響もあわせて書いています。',
  },
  {
    slug: 'security',
    name: '情報セキュリティ解説',
    description: 'ニュースで見かけるセキュリティの話題を、仕組みから分かりやすく。',
    intro: 'フィッシングやサポート詐欺、アカウント乗っ取り、ランサムウェアなど、身近な手口の仕組みと見分け方を解説しています。専門用語はできるだけ噛み砕き、今日からできる対策とセットで紹介します。',
  },
  {
    slug: 'stocks-assets',
    name: '株・資産管理',
    description: '株のチェックや資産管理を、ルールを決めて続ける実践メモ。',
    intro: 'チャートや決算の読み方、利確・損切りラインの決め方まで、特定の銘柄をすすめるのではなく「ルールを決めて検証する」視点でまとめています。初心者の方にも読み進めやすい順番を意識しています。NISA・iDeCoの記事は、専用カテゴリに分けています。',
  },
  {
    slug: 'nisa-ideco',
    name: 'NISA・iDeCo',
    description: 'NISAとiDeCoの仕組みと使い方を、順番に整理した解説シリーズ。',
    intro: 'NISAの2つの枠と1,800万円の仕組みから、口座の開き方、投資信託の選び方、積立の続け方、配当の受け取り方式、金融機関の変更、iDeCoとの使い分けまでを、シリーズで順番に解説しています。特定の商品や金融機関をすすめるのではなく、制度の仕組みと判断の軸を整理する記事です。初めての方は、まとめ記事から読むのがおすすめです。',
  },
  {
    slug: 'others',
    name: 'その他',
    description: '自己紹介や買ってよかったもの、日常の疑問を書く番外編など、暮らしの記録をまとめます。',
    intro: '自己紹介や愛犬むぎのこと、買ってよかったものなど、カテゴリに収まらない暮らしの記録です。日常の疑問や思いつきを不定期に書く「番外編」もここに置いています。',
  },
];

// ピックアップ: noteマネー掲載実績のある株記事3本（株管理・チャート・決算。2026-12-12更新）
// 自己紹介はトップ「初めての方へ」と重複するため外した
export const PICKUP_SLUGS = ['stock-management-ai', 'stock-chart', 'ai-2026'];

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
  { slug: 'blog', name: 'ブログのこと' },
  { slug: 'troubleshooting', name: '解決メモ' },
  { slug: 'extra', name: '番外編' },
];

export function tagName(slug) {
  return TAGS.find((t) => t.slug === slug)?.name ?? slug;
}

// 一覧カード用サムネイル（640px版）。カバーは /images/<slug>/cover.jpg 形式が前提で、
// 同じフォルダの cover-640.jpg を指す。記事ページのカバーはsrcsetで640px版と出し分け、OGPは原寸のまま使う
export function coverThumb(cover) {
  return cover ? cover.replace(/cover(_v\d+)?\.jpg$/, 'cover-640.jpg') : cover;
}
export function coverSrcset(cover) {
  return cover ? `${coverThumb(cover)} 640w, ${cover} 1280w` : undefined;
}
// カード画像の表示幅（.card-thumb はPC300px、スマホは横いっぱい）
export const CARD_SIZES = '(max-width: 560px) calc(100vw - 72px), 300px';
