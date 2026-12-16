export type NewsCategory = "お知らせ" | "新作" | "イベント" | "制作";

export type NewsItem = {
  /** 表示用の日付。日まで確定していないものは "2026.08" のように月まででよい */
  date: string;
  category: NewsCategory;
  title: string;
  /** "/"始まりは内部リンク、httpは外部リンク */
  href?: string;
};

/** 新しいものを先頭に追記していく */
export const news: NewsItem[] = [
  {
    date: "2026.12.16",
    category: "お知らせ",
    title: "日本のTRPGの歴史（1984年〜2026年）をまとめた記事を、Noteで無料公開しました",
    href: "https://note.com/061112160922/n/n8e1d6153d227"
  },
  {
    date: "2026.12.09",
    category: "イベント",
    title: "コミックマーケット109（冬コミ）の1日目・12月29日〈火〉に出展します。スペースは西1ホール「西つ-04a」です。『夢語りはティータイムのあとで』物理版（第二版）と、サークルメンバー・彼岸（かれぎし）さんの『明日の為に夢をみる』を頒布予定です"
  },
  {
    date: "2026.09.27",
    category: "新作",
    title: "モーショングラフィックスの自己紹介PV（87秒・音楽も自作）を公開しました",
    href: "/works/kaso-intro-pv"
  },
  {
    date: "2026.09.25",
    category: "制作",
    title: "『夢語りはティータイムのあとで』物理版（B5・248ページ）の入稿を終えました",
    href: "/works/yumegatari-teatime"
  },
  {
    date: "2026.09.21",
    category: "イベント",
    title: "ゲームマーケット2026秋（10月18日〈日〉）のスペースが「V009」に決まりました。『夢語りはティータイムのあとで』物理版を頒布予定です",
    href: "/works/yumegatari-teatime"
  },
  {
    date: "2026.09",
    category: "制作",
    title: "TRPGシナリオ製本ツール『Tojite』ver.2.0 をBOOTHでの頒布に向けて準備しています",
    href: "/tools"
  },
  {
    date: "2026.09",
    category: "お知らせ",
    title: "TRPG文化を対象にした論文を学術誌に投稿しました（査読中）",
    href: "/research"
  },
  {
    date: "2026.09",
    category: "お知らせ",
    title: "大学院の萌芽的研究資金支援制度に採択されました",
    href: "/research"
  },
  {
    date: "2026.09.02",
    category: "お知らせ",
    title: "サイトをリニューアルし、KASO集落工房の拠点サイトとして再スタートしました"
  },
  {
    date: "2026.08.30",
    category: "イベント",
    title: "TRPGマーケットオンラインに出展しました"
  },
  {
    date: "2026.08.22",
    category: "イベント",
    title: "コミックマーケット109（冬コミ）にサークル参加を申し込みました"
  },
  {
    date: "2026.08",
    category: "新作",
    title: "喫茶店・カフェの背景素材など、新作素材パックをBOOTHで頒布中です",
    href: "https://kasokatsumata.booth.pm/"
  }
];

export const latestNews = news.slice(0, 3);
