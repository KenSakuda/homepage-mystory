import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DocumentRequestForm from "./DocumentRequestForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "会社紹介資料 | 株式会社MyStory" },
  description:
    "株式会社MyStoryの4事業、支援の考え方、人事コンサルティング・人材育成・データ分析のサービス概要をまとめた会社紹介資料。",
  alternates: { canonical: "/document" },
  openGraph: {
    title: "会社紹介資料 | 株式会社MyStory",
    description: "MyStoryの事業と支援の進め方をまとめた紹介資料。",
    url: "/document",
    type: "website",
  },
};

const contents = [
  "MyStoryの強みと支援プロセス",
  "経営戦略を起点とする人事コンサルティング",
  "AI時代の人材育成・教育研修",
  "データ分析コンサルティングのサービス",
  "スポーツアナリティクス事業",
];

export default function DocumentPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.titleBand}>
          <h1>MyStoryの会社紹介資料</h1>
          <p>COMPANY INTRODUCTION</p>
        </header>
        <div className={styles.grid}>
          <section
            className={styles.introduction}
            aria-labelledby="document-contents"
          >
            <figure className={styles.preview}>
              <div
                className={styles.paperStack}
                aria-label="会社紹介資料の表紙と掲載ページ"
              >
                {[4, 3, 2, 1].map((page) => (
                  <Image
                    key={page}
                    src={`/renewal/document-page-${page}.png`}
                    alt={
                      page === 1
                        ? "会社紹介資料の表紙：データから、人と事業の未来を設計する。"
                        : ""
                    }
                    width={679}
                    height={960}
                    sizes="(max-width: 820px) 50vw, 340px"
                    className={`${styles.paper} ${styles[`paper${page}`]}`}
                  />
                ))}
              </div>
              <figcaption>会社紹介資料（PDF・全4ページ）</figcaption>
            </figure>
            <p className={styles.lead}>
              経営戦略と人事制度をつなぎ、分析を意思決定と行動に変える。
              MyStoryの4つの事業と、データサイエンス・経済学・財務分析を基盤とした支援の考え方をご紹介します。
              具体的なご相談の前に、私たちの専門性やサービスを知りたい方におすすめの資料です。
            </p>
            <h2 id="document-contents" className={styles.contentsTitle}>
              資料の内容
            </h2>
            <ul className={styles.contents}>
              {contents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.description}>
              人事制度の設計から、人材育成、データの正しい理解と分析・施策への活用まで、
              MyStoryがどのように企業の課題解決を支援するのかをまとめています。
            </p>
            <Link className={styles.contactLink} href="/contact">
              具体的なご相談はこちら <span aria-hidden="true">→</span>
            </Link>
          </section>
          <section
            className={styles.request}
            aria-labelledby="document-request"
          >
            <h2 id="document-request">会社紹介資料のお申し込み</h2>
            <p className={styles.requestLead}>
              必要事項をご入力の上、資料をお受け取りください。
            </p>
            <DocumentRequestForm />
          </section>
        </div>
      </div>
    </main>
  );
}
