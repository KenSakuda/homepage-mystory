export type NavLink = { title: string; href: string };
export type ServiceGroup = { title: string; href: string; links: NavLink[] };

export const analyticsLinks: NavLink[] = [
  { title: "受託分析・データ利活用支援", href: "/analytics/consulting" },
  { title: "データ分析ツールの提供", href: "/analytics/tools" },
  { title: "プライシングサービス", href: "/analytics/pricing" },
  {
    title: "マーケットシェア推定サービス",
    href: "/analytics/share-prediction",
  },
  { title: "ピープルアナリティクス", href: "/analytics/people-analytics" },
  { title: "画像・動画認識サービス", href: "/analytics/image-recognition" },
  { title: "AIエージェントの開発", href: "/analytics/ai-agent" },
];

export const serviceGroups: ServiceGroup[] = [
  {
    title: "人事コンサルティング",
    href: "/#hr",
    links: [
      { title: "経営戦略・人事制度・人的資本", href: "/hr-consulting" },
      { title: "採用・配置・育成・評価・退職", href: "/#hr-lifecycle" },
      { title: "配属最適化SaaS（開発中）", href: "/#assignment" },
    ],
  },
  {
    title: "人材育成・教育研修",
    href: "/#education",
    links: [
      { title: "法人研修（データ分析・リサーチ）", href: "/#training" },
      { title: "セミナー・コーチング", href: "/#training" },
      { title: "オンラインスクール・プロジェクト型育成", href: "/#training" },
      { title: "アドバイザリー・メンタリング・教育機関", href: "/#training" },
    ],
  },
  {
    title: "データ分析コンサルティング",
    href: "/#analytics",
    links: analyticsLinks,
  },
  {
    title: "スポーツアナリティクス",
    href: "/#sports",
    links: [
      { title: "Deep Sports", href: "/media" },
      { title: "チーム分析・ツール開発・イベント等", href: "/#sports" },
    ],
  },
];

export const insightLinks: NavLink[] = [
  { title: "コラム", href: "/column" },
  { title: "お役立ち資料", href: "/whitepaper" },
  { title: "公開分析データ", href: "/analytics-data" },
  { title: "会社紹介資料", href: "/document" },
];

export const strengthLinks: NavLink[] = [
  { title: "MyStoryの支援方法", href: "/#approach" },
  { title: "MyStoryの強み", href: "/strength" },
  { title: "分析事例集", href: "/case-studies" },
  { title: "AI時代の分析と人材育成", href: "/#ai-era" },
];

export const corporateLinks: NavLink[] = [
  { title: "会社概要", href: "/company" },
  { title: "お知らせ", href: "/news" },
  { title: "採用情報", href: "/recruit" },
];
