export const SITE = {
  name: 'ムームーセレクト',
  logoText: 'MUMU SELECT blog',
  description: 'AI活用・セキュリティ・株と資産管理の実践メモ',
  noteUrl: 'https://note.com/moomoo_select',
  membershipUrl: 'https://note.com/moomoo_select/membership',
  icon: '/images/profile-icon.png',
  lineStampsUrl: 'https://store.line.me/stickershop/author/6860372/ja',
  disclaimer: '当ブログは個人が運営するもので、特定の企業・団体とは関係ありません',
};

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
