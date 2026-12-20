// import styles from "./page.module.css";
// import Image from "next/image";
// import Link from "next/link";
// import AutoPlayVideo from "@/app/_components/AutoPlayVideo";
// import ServiceSectionGrid, {
//   ServiceCard,
// } from "@/app/_components/ServiceSectionGrid";
// import ServiceSectionVisual from "@/app/_components/ServiceSectionVisual";
// import { getNewsList, getColumnList } from "@/app/_libs/microcms";
// import { TOP_NEWS_LIMIT } from "@/app/_constants";
// import NewsList from "@/app/_components/NewsList";
// import ColumnCards from "./_components/ColumnCards";
// import ButtonLink from "@/app/_components/ButtonLink";
// import ContactSection from "./_components/ContactSection";

// export default async function Page() {
//   const news = await getNewsList({ limit: TOP_NEWS_LIMIT });
//   const columns = await getColumnList({ limit: TOP_NEWS_LIMIT });

//   const analytics_cards: ServiceCard[] = [
//     {
//       href: "/analytics/consulting",
//       title: "受託分析/データ利活用支援",
//       iconSrc: "/service_data-analytics_icon1.png",
//     },
//     {
//       href: "/analytics/tools",
//       title: "データ分析ツールの提供",
//       iconSrc: "/service_data-analytics_icon2.png",
//     },
//     {
//       href: "/analytics/pricing",
//       title: "プライシングサービス",
//       iconSrc: "/service_data-analytics_icon4.png",
//     },
//     {
//       href: "/analytics/share-prediction",
//       title: "シェア推定サービス",
//       iconSrc: "/service_data-analytics_icon5.png",
//     },
//     {
//       href: "/analytics/people-analytics",
//       title: "ピープルアナリティクス",
//       iconSrc: "/service_data-analytics_icon6.png",
//     },
//     {
//       href: "/analytics/image-recognition",
//       title: "画像・動画認識サービス",
//       iconSrc: "/service_data-analytics_icon7.png",
//     },
//     {
//       href: "/analytics/ai-agent",
//       title: "AIエージェントの開発",
//       iconSrc: "/service_data-analytics_icon8.png",
//     },
//   ];

//   const blockchain_cards: ServiceCard[] = [
//     {
//       href: "/blockchain/passport",
//       title: "Battery Passport対応支援",
//       iconSrc: "/service_blockchain_icon3.png",
//     },
//     {
//       href: "/blockchain/decision-intelligence",
//       title: "クラウドソーシング予測による意思決定支援",
//       iconSrc: "/service_blockchain_icon2.png",
//     },
//     {
//       href: "/blockchain/membership-nft",
//       title: "会員証NFT・デジタル会員権 開発",
//       iconSrc: "/service_blockchain_icon1.png",
//     },
//     {
//       href: "/blockchain/dao-governance",
//       title: "DAO/コミュニティ運営基盤 構築",
//       iconSrc: "/service_blockchain_icon4.png",
//     },
//   ];

//   return (
//     <>
//       <section className={styles.hero}>
//         <AutoPlayVideo
//           className={styles.bgVideo}
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="none"
//           poster="/Hero.png"
//           crossOrigin="anonymous"
//           sources={[
//             { src: "/Hero.webm", type: "video/webm" },
//             { src: "/Hero.mp4", type: "video/mp4" },
//           ]}
//         />
//         <div className={styles.heroOverlay} />

//         <div className={styles.heroInner}>
//           <h1 className={styles.heroTitle}>
//             <span className={styles.kicker}>
//               先端技術と経済学で、意思決定をもっとスマートに
//             </span>
//             <span className={styles.headline}>
//               データに基づいた
//               <em> 意思決定を支援</em>
//             </span>
//             <span className={styles.subcopy}>
//               データ分析や経済学のビジネス活用の相談ならMyStory
//             </span>
//           </h1>

//           {/* 2CTA（フォーム＆DeepSports） */}
//           <div className={styles.ctaRow}>
//             <Link
//               href="/contact"
//               className={`${styles.cta} ${styles.ctaPrimary}`}
//             >
//               <Image src="/icon_mail.svg" alt="" width={28} height={28} />
//               <span>
//                 詳しく話を聞きたい
//                 <strong>ご相談はこちら</strong>
//               </span>
//             </Link>
//             <Link
//               href="https://deepsports.b-mystory.com/"
//               className={`${styles.cta} ${styles.ctaGhost}`}
//             >
//               <Image src="/icon_sports.svg" alt="" width={28} height={28} />
//               <span>
//                 『Deep Sports』
//                 <strong>ニュースサイトへ</strong>
//               </span>
//             </Link>
//           </div>
//         </div>
//       </section>

//       <ServiceSectionGrid
//         eyebrow="データ分析コンサルティング事業"
//         title="データ分析でビジネス課題解決・収益成長を加速させる伴走支援"
//         description="MyStoryのデータ分析コンサルティング事業は、統計学・機械学習といった技術面の専門性と、行動経済学・消費者行動理論といった行動科学の専門知見を掛け合わせた“意思決定に繋がる”データ分析を提供できることが特徴です。プライシング、ピープルアナリティクスなど各種分析ソリューションを展開しており、あわせてデータ分析ツールの開発・販売も行っています。"
//         cards={analytics_cards}
//       />

//       <ServiceSectionVisual
//         eyebrow="人事コンサルティング事業"
//         title="組織・人事領域の制度策定に関するコンサルティング"
//         description=""
//         image={{
//           src: "/services_analytics_hero.jpg",
//           alt: "NoImage",
//         }}
//         visualLink={{ href: "/hr-consulting" }}
//       />

//       <ServiceSectionVisual
//         eyebrow="デジタルメディア事業"
//         title="スポーツアナリティクス特化型ニュースサイト『Deep Sports』の運営"
//         description="スポーツアナリティクスに特化したデジタルメディア『Deep Sports』を企画・運営。各種スポーツ競技のプレーや試合結果をデータで“観る”深い考察記事や、経済学の観点からスポーツの制度や歴史を学ぶ記事のほか、AIによるJリーグや競馬の結果予測などを発信し、データ活用で新しいスポーツ観戦体験を提供します。"
//         image={{
//           src: "/deepsports.png",
//           alt: "Deep Sports画面",
//         }}
//         visualLink={{ href: "/media" }}
//       />

//       <ServiceSectionVisual
//         eyebrow="ヘルスケア事業"
//         title="データ×行動科学で健康行動を後押しするヘルスケア関連アプリ『StoryFit』を開発中"
//         description="栄養・運動・睡眠・ストレス状況をアプリで可視化し、一人ひとりの性格特性や生活データに合わせたナッジで行動変容を支援するアプリ『StoryFit』を開発中です。理学療法士・栄養士など“健康の専門家”とも連携し、対面での健康増進コンサルティングサービスや個別レポートも提供する予定で、個人の健康改善から法人・自治体の健康経営の支援も可能なアプリです。"
//         image={{
//           src: "/storyfit_top.png",
//           alt: "StoryFir画面",
//         }}
//         visualLink={{ href: "/healthcare" }}
//       />

//       <ServiceSectionGrid
//         eyebrow="ブロックチェーン事業"
//         title="ブロックチェーンで新しい顧客体験・事業モデルを形にする伴走開発支援"
//         description="MyStoryのブロックチェーン事業は、スマートコントラクト開発を中心に、会員証NFTやトークンを活用したポイント制度など、企業の“実運用”に耐えるWeb3施策・プロダクトを企画から実装まで一気通貫で支援できることが特徴です。NFT/DeFi/DAOといった技術要素を、要件定義・セキュリティ設計・運用ルールに落とし込み、PoCで終わらないプロダクト開発へつなげます。将来的にはブロックチェーン機能を搭載した自社プロダクトの開発・提供も見据え、受託開発とプロダクト開発の両輪で価値創出を進めています。"
//         cards={blockchain_cards}
//       />

//       <section className={styles.categoryLinks}>
//         <div className={styles.inner}>
//           <div className={styles.categoryGrid}>
//             <Link href="/whitepaper" className={styles.categoryLargeCard}>
//               <Image
//                 src="/marketing-content.webp"
//                 alt="whitepaper"
//                 width={600}
//                 height={400}
//                 className={styles.categoryImage}
//               />
//               <div className={styles.categoryText}>
//                 <h3>マーケティング活動お役立ち資料</h3>
//                 <p>くわしく見る</p>
//               </div>
//             </Link>
//             <div className={styles.categorySmallCards}>
//               <Link href="/movie" className={styles.categorySmallCard}>
//                 <Image
//                   src="/movie.png"
//                   alt="分析データ"
//                   width={600}
//                   height={400}
//                   className={styles.categoryImage}
//                 />
//                 <div className={styles.categoryText}>
//                   <h3>動画素材</h3>
//                   <p>※コンテンツ準備中</p>
//                 </div>
//               </Link>
//               <Link href="/company" className={styles.categorySmallCard}>
//                 <Image
//                   src="/office.jpg"
//                   alt="企業情報"
//                   width={600}
//                   height={400}
//                   className={styles.categoryImage}
//                 />
//                 <div className={styles.categoryText}>
//                   <h3>企業情報</h3>
//                   <p>くわしく見る</p>
//                 </div>
//               </Link>
//               <Link href="/recruit" className={styles.categorySmallCard}>
//                 <Image
//                   src="/dummy.png"
//                   alt="採用情報"
//                   width={600}
//                   height={400}
//                   className={styles.categoryImage}
//                 />
//                 <div className={styles.categoryText}>
//                   <h3>採用情報</h3>
//                   <p>くわしく見る</p>
//                 </div>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className={styles.news}>
//         <div className={styles.newsTitle}>
//           <h2>News</h2>
//           <p>お知らせ</p>
//         </div>
//         <NewsList news={news.contents} />
//         <div className={styles.newsLink}>
//           <ButtonLink href="/news">お知らせ一覧</ButtonLink>
//         </div>
//       </section>

//       <section className={`${styles.news} ${styles.showcase}`}>
//         <div className={styles.showcaseHeader}>
//           <h2>Column</h2>
//           <p>
//             データ分析や経済学に関するコラムや、統計の用語解説などをまとめています
//           </p>
//         </div>

//         <div className={styles.showcaseTrack}>
//           <ColumnCards columns={columns.contents} />
//         </div>

//         <div className={styles.newsLink}>
//           <ButtonLink href="/column">コラム一覧へ</ButtonLink>
//         </div>
//       </section>
//       <ContactSection />
//     </>
//   );
// }

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getNewsList, getColumnList } from "@/app/_libs/microcms";
import ViewportVideo from "@/app/_components/ViewportVideo";
import NewsList from "@/app/_components/NewsList";
import ColumnCards from "@/app/_components/ColumnCards";
import { analyticsLinks } from "@/app/_libs/renewal-navigation";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "株式会社MyStory | 人事コンサルティング・人材育成・データ分析",
  },
  description:
    "株式会社MyStoryは、データサイエンス・経済学・財務分析を基盤に、経営戦略と人事制度をつなぐ人事コンサルティング、法人研修・人材育成、データ分析、スポーツアナリティクスを展開します。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "株式会社MyStory | データから、人と事業の未来を設計する",
    description:
      "経営戦略と人事制度をつなぎ、分析を意思決定と行動に変える。MyStoryの4つの事業。",
    url: "/",
    type: "website",
    siteName: "株式会社MyStory",
  },
};

const entries = [
  {
    question: "経営戦略と人事制度を整合させたい",
    detail: "人材戦略・賃金・等級・人的資本・事業計画",
    href: "/#hr",
  },
  {
    question: "採用・配属・育成・定着を改善したい",
    detail: "人材ポートフォリオ・配置最適化・退職要因分析",
    href: "/#hr-lifecycle",
  },
  {
    question: "AI時代に自ら考えられる人材を育てたい",
    detail: "法人研修・リサーチ・実践型人材育成",
    href: "/#education",
  },
  {
    question: "分析結果を具体的な施策につなげたい",
    detail: "データ整備・因果推論・需要予測・価格設計",
    href: "/#analytics",
  },
  {
    question: "スポーツの現場にデータを活かしたい",
    detail: "競技分析・データ発信・分析ツール",
    href: "/#sports",
  },
];

const issues = [
  [
    "AIにデータを渡せば、正しい結論が出る？",
    "欠損値、記録ルールの変化、観測される人の偏り。データが生まれた背景を理解しなければ、もっともらしい結果でも判断を誤ります。",
  ],
  [
    "その人事制度は、事業戦略とつながっている？",
    "売上構造や利益率、成長の制約が異なれば、採用すべき人材や評価・報酬のあり方も異なります。他社の制度を移植するだけでは課題は解けません。",
  ],
  [
    "精度の高いモデルが、現場を変えている？",
    "予測に有用な変数と、施策で変えられる要因は同じとは限りません。結果を出すだけでなく、どの打ち手に結びつくかを考えます。",
  ],
  [
    "研修後、AIの回答を検証できるようになった？",
    "手順やプログラミングだけではなく、問題を定義し、分析の前提を問い、再現性や限界を判断できる力が必要です。",
  ],
];

const method = [
  {
    title: "事業とデータを理解する",
    label: "UNDERSTAND",
    detail:
      "財務諸表・経営指標・現場へのヒアリングから事業構造を把握。データの定義、生成過程、欠損や偏りを確認し、解くべき問いを定めます。",
    output: "事業構造・課題定義 / データ品質",
  },
  {
    title: "仮説を検証する",
    label: "VALIDATE",
    detail:
      "統計学・計量経済学・機械学習・社会調査の専門性を用いて、予測、要因分析、効果検証、シミュレーションを設計します。",
    output: "検証結果 / 選択肢と不確実性",
  },
  {
    title: "意思決定と実行につなげる",
    label: "ACT",
    detail:
      "経営・人事・事業の関係者と結果を解釈し、実現可能な施策・制度・育成計画を具体化。実行後の効果検証まで見据えます。",
    output: "施策提案 / KPI・次の検証",
  },
];

const lifecycle = [
  ["経営・事業戦略", "事業構造・財務分析・人材ポートフォリオ設計"],
  ["採用", "採用要件・活躍人材像・選考指標"],
  ["配属", "配置最適化・適性と希望の両立"],
  ["育成", "研修設計・スキル評価・効果検証"],
  ["活躍", "エンゲージメント・生産性・ハイパフォーマー分析"],
  ["評価・報酬", "等級・評価・賃金制度・人件費シミュレーション"],
  ["退職・定着", "退職要因・予測・休職や離職の予防施策"],
  ["シニア活用", "嘱託・再雇用・役割設計"],
  ["退職金・企業年金", "制度の現状整理・費用試算・選択肢の検討"],
];

const training = [
  [
    "法人研修：データ分析",
    "分析設計・データ前処理・統計・機械学習・結果の解釈",
  ],
  [
    "法人研修：マーケティングリサーチ",
    "課題設定・定量／定性調査・設問設計・サンプリング・集計",
  ],
  ["セミナー講師", "データ活用・AI・経済学・人事分析の実践的なテーマ"],
  ["コーチング", "問いを通じた主体的な思考・課題発見と実行支援"],
  ["オンラインスクール", "体系的な知識習得と実践課題（展開構想）"],
  [
    "プロジェクト型人材育成",
    "自社データ・実課題を用いた仮説設計から施策提案まで",
  ],
  [
    "アドバイザリー・メンタリング",
    "調査・分析のレビュー、壁打ち、実務上の判断を伴走",
  ],
  ["大学・短大等の教育機関", "社会科学・データ分析・生成AI活用等の教育支援"],
];

const cases = [
  {
    field: "旅行・サービス業",
    title: "欠損値を、機械的に埋めない。",
    challenge: "従業員データの欠損に、業務上の意味が含まれる可能性がある。",
    approach:
      "記録ルールや業務背景を把握した上で、欠損の理由に応じた前処理方針を検討。",
    action: "分析対象・補完方法の妥当性を確保し、結果の解釈を改善する。",
    href: "/analytics/people-analytics",
  },
  {
    field: "IT・人材サービス業",
    title: "数値の定義から、生産性を捉え直す。",
    challenge:
      "稼働率・稼働単価・スキル情報をそのままモデル入力すると実態を誤解する可能性がある。",
    approach:
      "業務の定義を踏まえたデータ加工と、トピックモデルによる潜在的なスキルの把握を検討。",
    action: "事業・人材の構造理解を、育成や配置の検討材料にする。",
    href: "/analytics/consulting",
  },
  {
    field: "IT・人材サービス業",
    title: "退職理由を、施策に結びつく形で聞く。",
    challenge:
      "直接質問だけでは社会的望ましさや回答しづらさにより本音が見えにくい。",
    approach:
      "間接質問法を活用した聴取方法を提案し、給与データも制度の現状把握に活用。",
    action: "退職要因の理解と、賃金制度・定着施策の見直しにつなげる。",
    href: "/hr-consulting",
  },
];

function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${styles.arrowLink} ${className}`}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <p className={styles.eyebrow}>{label}</p>
      <h2>{title}</h2>
      {description && (
        <p className={styles.sectionDescription}>{description}</p>
      )}
    </div>
  );
}

export default async function Page() {
  const [newsResult, columnsResult] = await Promise.allSettled([
    getNewsList({ limit: 3, orders: "-publishedAt" }),
    getColumnList({ limit: 3, orders: "-publishedAt" }),
  ]);
  if (newsResult.status === "rejected")
    console.error("トップページ: お知らせの取得に失敗しました。");
  if (columnsResult.status === "rejected")
    console.error("トップページ: コラムの取得に失敗しました。");

  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroVisual}>
          <Image
            src="/renewal/hero-organization.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 100vw, (max-width: 1560px) 94vw, 1480px"
            className={styles.heroImage}
          />
          <div className={styles.heroShade} aria-hidden="true" />
          <div className={styles.heroContent}>
            <h1 id="hero-title">
              <span>データから、</span>
              <span>
                人と事業の未来を<em>設計する。</em>
              </span>
            </h1>
            <p className={styles.heroLead}>
              経営戦略と人事制度をつなぎ、分析を意思決定と行動に変える。
            </p>
            <p className={styles.heroSub}>
              MyStoryは、データサイエンス・経済学・財務分析を基盤に、企業の人事戦略、人材育成、データ利活用を支援するコンサルティング会社です。
            </p>
            <div className={styles.heroActions}>
              <ArrowLink href="/contact" className={styles.primary}>
                ご相談
              </ArrowLink>
              <ArrowLink href="/document" className={styles.darkOutline}>
                会社紹介資料
              </ArrowLink>
            </div>
          </div>
        </div>
        <div className={styles.heroDocument}>
          <Link href="/document" className={styles.heroDocumentLink}>
            MyStoryのご紹介資料
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section id="challenges" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.entryGrid}>
            <SectionHeading
              label="課題から探す"
              title="解決したい課題から、支援を考える。"
              description="データ分析の手法が決まっていなくても構いません。経営・人事・現場が直面する問いから、必要なデータと支援方法を一緒に考えます。"
            />
            <div className={styles.entryList}>
              {entries.map((entry) => (
                <Link
                  key={entry.question}
                  href={entry.href}
                  className={styles.entryRow}
                >
                  <div>
                    <strong>{entry.question}</strong>
                    <span>{entry.detail}</span>
                  </div>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="ai-era" className={`${styles.section} ${styles.soft}`}>
        <div className={styles.container}>
          <SectionHeading
            label="AI時代の課題"
            title="分析ができることと、正しく判断できることは違う。"
            description="生成AIは分析や調査を効率化します。一方、データの背景や事業の仕組みへの理解を欠いたままでは、便利なツールが誤った意思決定を加速させることもあります。"
          />
          <div className={styles.issueGrid}>
            {issues.map(([title, detail]) => (
              <article className={styles.issue} key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            label="MyStoryの支援方法"
            title="問いを定義し、根拠をつくり、実行につなげる。"
            description="分析技術だけではなく、事業を理解する力、検証する力、実務に落とし込む力を組み合わせます。"
          />
          <div className={styles.methodTrack}>
            {method.map((item, index) => (
              <article className={styles.methodCard} key={item.label}>
                <div className={styles.methodHead}>
                  <span className={styles.step}>0{index + 1}</span>
                  <span>{item.label}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <div className={styles.methodOutput}>
                  <small>主なアウトプット</small>
                  <strong>{item.output}</strong>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.feedback}>
            <span aria-hidden="true">↺</span>{" "}
            施策実行後の結果を次の課題設定に活かす
          </div>
          <div className={styles.sectionLink}>
            <ArrowLink href="/strength">MyStoryの強みを詳しく見る</ArrowLink>
          </div>
        </div>
      </section>

      <section id="services" className={`${styles.section} ${styles.soft}`}>
        <div className={styles.container}>
          <SectionHeading
            label="事業・サービス"
            title="データを軸にした4つの事業。"
            description="企業の経営課題から、組織・人材、分析の実務、スポーツの現場まで。専門性を活かし、それぞれの領域の意思決定を支援します。"
          />
          <article className={styles.serviceBlock} id="hr">
            <div className={styles.serviceIntro}>
              <div>
                <p className={styles.serviceNumber}>01 / HUMAN RESOURCES</p>
                <h3>人事コンサルティング事業</h3>
                <h4>経営戦略から、企業ごとの人事制度を導く。</h4>
                <p>
                  財務諸表・経営指標から事業構造、成長性、収益性、生産性を把握。市場・顧客・従業員データを掛け合わせ、業績変動要因、事業ポートフォリオ、必要な人的資本を検討します。企業価値評価・ビジネスアカウンティングの知見とピープルアナリティクスを活かし、企業文化や事業計画に沿った人材戦略・制度設計を支援します。
                </p>
                <ArrowLink href="/hr-consulting">
                  人事コンサルティングの詳細
                </ArrowLink>
              </div>
              <div className={styles.bridge}>
                <span>財務・経営データ</span>
                <span>人事データ</span>
                <div className={styles.bridgeDown}>↓</div>
                <strong>事業戦略 × 人材戦略</strong>
                <div className={styles.bridgeDown}>↓</div>
                <span>人事制度・人材配置・育成</span>
              </div>
            </div>
            <div id="hr-lifecycle" className={styles.lifecycle}>
              <h4>人材のライフサイクルを、経営視点で支援</h4>
              <ol>
                {lifecycle.map(([title, detail]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </li>
                ))}
              </ol>
              <p className={styles.serviceNote}>
                横断的な支援：人件費・外注見積の妥当性検討、データ整備・補正、エンゲージメント／パルスサーベイ、ピープルアナリティクス。退職金・企業年金の専門資格を要する領域は、必要に応じて専門家との連携を前提とします。
              </p>
            </div>
            <div id="assignment" className={styles.product}>
              <div>
                <p className={styles.productStatus}>
                  開発中 · 2027年6月頃ローンチ予定
                </p>
                <h4>配属最適化SaaS</h4>
                <p>
                  人材のスキル・志向・希望と組織の要件・配置制約を踏まえ、配属案の比較・検討を支援するシステムを開発しています。
                </p>
              </div>
              <ArrowLink href="/contact" className={styles.outline}>
                開発・導入について相談
              </ArrowLink>
            </div>
          </article>

          <article className={styles.serviceBlock} id="education">
            <div className={styles.serviceIntro}>
              <div>
                <p className={styles.serviceNumber}>
                  02 / LEARNING & DEVELOPMENT
                </p>
                <h3>人材育成・教育研修事業</h3>
                <h4>AIを使いこなす前に、正しく考える力を。</h4>
                <p>
                  生成AIの出力を鵜呑みにするのではなく、問いを設計し、データの妥当性を判断し、ビジネスを前進させる分析・リサーチができる人材を育てます。知識を教える研修と、実課題への伴走・コーチングを組み合わせます。
                </p>
                <ArrowLink href="/contact">
                  研修・人材育成について相談
                </ArrowLink>
              </div>
              <div className={styles.photo}>
                <Image
                  src="/office.jpg"
                  alt="オフィスのイメージ"
                  fill
                  sizes="(max-width: 850px) 100vw, 40vw"
                />
              </div>
            </div>
            <div id="training" className={styles.listGrid}>
              {training.map(([title, detail]) => (
                <div key={title}>
                  <h4>{title}</h4>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className={styles.serviceBlock} id="analytics">
            <div className={styles.serviceIntro}>
              <div>
                <p className={styles.serviceNumber}>03 / DATA ANALYTICS</p>
                <h3>データ分析コンサルティング事業</h3>
                <h4>高度な分析を、実務に役立つ分析へ。</h4>
                <p>
                  統計学・機械学習・計量経済学・行動科学の専門性を活かし、課題設定、データ整備、分析設計、検証から施策提案まで一貫して支援します。分析モデルの精度だけでは測れない、ビジネスにおける意思決定の質を重視します。
                </p>
              </div>
              <div className={styles.analysisVisual}>
                <div className={styles.miniBars} aria-hidden="true">
                  {[38, 54, 44, 68, 62, 84, 72, 94].map((n, i) => (
                    <i key={i} style={{ height: n + "%" }} />
                  ))}
                </div>
                <strong>分析結果 → 施策の選択肢</strong>
                <small>データの意味を捉え、実行可能な打ち手へ</small>
              </div>
            </div>
            <ul className={styles.analyticsGrid}>
              {analyticsLinks.map((link) => (
                <li key={link.href}>
                  <ArrowLink href={link.href}>{link.title}</ArrowLink>
                </li>
              ))}
            </ul>
          </article>

          <article className={styles.serviceBlock} id="sports">
            <div className={styles.serviceIntro}>
              <div>
                <p className={styles.serviceNumber}>04 / SPORTS ANALYTICS</p>
                <h3>スポーツアナリティクス事業</h3>
                <h4>競技を、データでもっと深く理解する。</h4>
                <p>
                  スポーツアナリティクス特化型メディア「Deep
                  Sports」を起点に、競技分析、分析技術の実装、次世代のデータサイエンス人材育成へと事業を広げていきます。
                </p>
                <ArrowLink href="https://deepsports.b-mystory.com/">
                  Deep Sportsへ
                </ArrowLink>
              </div>
              <div className={styles.photo}>
                <Image
                  src="/deepsports.png"
                  alt="スポーツアナリティクスメディア Deep Sports"
                  fill
                  sizes="(max-width: 850px) 100vw, 40vw"
                  className={styles.containImage}
                />
              </div>
            </div>
            <div className={styles.listGrid}>
              <div>
                <h4>スポーツメディア</h4>
                <p>Deep Sportsによる分析記事・データ活用の情報発信</p>
              </div>
              <div>
                <h4>プロスポーツチームの分析支援</h4>
                <p>競技・戦術・選手データの活用支援（展開構想）</p>
              </div>
              <div>
                <h4>スポーツ分析ツールの開発</h4>
                <p>映像・イベント・トラッキングデータの利活用（開発構想）</p>
              </div>
              {/* <div>
                <h4>データサイエンスイベント</h4>
                <p>学生向けコンペティション等の企画・共催（構想）</p>
              </div>
              <div>
                <h4>プロスポーツチームとの連携</h4>
                <p>アンバサダー活動等を通じた価値発信（連携構想）</p>
              </div> */}
            </div>
            <div className={styles.sectionLink}>
              <ArrowLink href="/media">既存のメディア事業について</ArrowLink>
            </div>
          </article>
        </div>
      </section>

      <section id="cases" className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            label="分析・支援事例"
            title="データの向こう側にある、ビジネスを考える。"
            description="分析技術そのものではなく、データの意味、ビジネス課題、施策への接続をどのように考えるか。取り組みの一部を匿名化した形で紹介します。"
          />
          <div className={styles.caseGrid}>
            {cases.map((item) => (
              <article key={item.title} className={styles.caseCard}>
                <p className={styles.caseField}>{item.field}</p>
                <h3>{item.title}</h3>
                <dl>
                  <dt>課題</dt>
                  <dd>{item.challenge}</dd>
                  <dt>支援アプローチ</dt>
                  <dd>{item.approach}</dd>
                  <dt>目指す活用</dt>
                  <dd>{item.action}</dd>
                </dl>
                <ArrowLink href={item.href}>関連サービス</ArrowLink>
              </article>
            ))}
          </div>
          <div className={styles.sectionLink}>
            <ArrowLink href="/case-studies">分析事例集を見る</ArrowLink>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.filmSection}`} id="film">
        <div className={styles.container}>
          <div className={styles.filmIntro}>
            <div>
              <p className={styles.eyebrow}>MyStoryの考え方</p>
              <h2>
                AI時代だからこそ、
                <br />
                分析の本質を問い直す。
              </h2>
            </div>
          </div>
          <ViewportVideo className={styles.film} />
        </div>
      </section>

      <section id="insights" className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            label="知見・情報発信"
            title="仕事に活かせるデータの知見。"
            description="データ分析、社会調査、経済学、人事・組織に関するコラムや実務資料をお届けします。"
          />
          {columnsResult.status === "fulfilled" &&
          columnsResult.value.contents.length > 0 ? (
            <div className={styles.columnTrack}>
              <ColumnCards columns={columnsResult.value.contents.slice(0, 3)} />
            </div>
          ) : (
            <p className={styles.empty}>
              最新のコラムは一覧ページからご覧いただけます。
            </p>
          )}
          <div className={styles.resources}>
            <ArrowLink href="/column">コラム一覧</ArrowLink>
            <ArrowLink href="/whitepaper">お役立ち資料</ArrowLink>
            <ArrowLink href="/analytics-data">公開分析データ</ArrowLink>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.soft}`} id="news">
        <div className={styles.container}>
          <div className={styles.newsHead}>
            <SectionHeading label="お知らせ" title="News" />
            <ArrowLink href="/news">お知らせ一覧</ArrowLink>
          </div>
          {newsResult.status === "fulfilled" &&
          newsResult.value.contents.length > 0 ? (
            <NewsList news={newsResult.value.contents.slice(0, 3)} />
          ) : (
            <p className={styles.empty}>
              お知らせ一覧から最新情報をご確認ください。
            </p>
          )}
        </div>
      </section>

      <section className={styles.manifesto}>
        <div className={styles.container}>
          <div className={styles.manifestoGrid}>
            <p className={styles.eyebrow}>私たちが目指すもの</p>
            <div>
              <h2>
                答えを出すだけでなく、
                <br />
                問いを深める会社でありたい。
              </h2>
              <p>
                数字が示す現象の背後には、事業の仕組みがあり、人の行動があり、組織の文化があります。データを正しく理解し、経営と現場の意思決定をつなげる。そして、クライアントとともに考え、学び、行動する。私たちはその先に、人と事業が成長し続ける未来を描きます。
              </p>
              <ArrowLink href="/company">株式会社MyStoryについて</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>ご相談・資料</p>
          <h2>
            課題がまだ明確でなくても、
            <br />
            まずは現状をお聞かせください。
          </h2>
          <div className={styles.contactSteps}>
            <div>
              <strong>ヒアリング</strong>
              <p>事業・組織の状況と悩みを伺う</p>
            </div>
            <div>
              <strong>課題と選択肢の整理</strong>
              <p>必要なデータ・検証と支援方法を明確にする</p>
            </div>
            <div>
              <strong>進め方のご提案</strong>
              <p>目的に応じた分析・制度設計・育成をご提案</p>
            </div>
          </div>
          <div className={styles.heroActions}>
            <ArrowLink href="/contact" className={styles.primary}>
              相談する
            </ArrowLink>
            <ArrowLink href="/document" className={styles.darkOutline}>
              会社紹介資料を見る
            </ArrowLink>
          </div>
        </div>
      </section>
    </main>
  );
}
