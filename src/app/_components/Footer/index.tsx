import styles from "./index.module.css";
import Link from "next/link";
import {
  serviceGroups,
  insightLinks,
  strengthLinks,
  corporateLinks,
} from "@/app/_libs/renewal-navigation";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <div>
            <Link href="/" className={styles.brand}>
              MyStory<span>.</span>
            </Link>
            <p>データから、人と事業の未来を設計する。</p>
          </div>
          <div className={styles.actions}>
            <Link href="/document">会社紹介資料 →</Link>
            <Link href="/contact">お問い合わせ →</Link>
          </div>
        </div>
        <nav aria-label="フッターナビゲーション" className={styles.nav}>
          {serviceGroups.map((group) => (
            <section key={group.href}>
              <h2>
                <Link href={group.href}>{group.title}</Link>
              </h2>
              <ul>
                {group.links.map((item, i) => (
                  <li key={item.href + i}>
                    <Link href={item.href}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section>
            <h2>特徴・知見</h2>
            <ul>
              {[...strengthLinks, ...insightLinks].map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>企業情報</h2>
            <ul>
              {corporateLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">お問い合わせ</Link>
              </li>
            </ul>
          </section>
        </nav>
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} MyStory Inc. All Rights Reserved.</p>
          <Link href="/privacypolicy">プライバシーポリシー</Link>
        </div>
      </div>
    </footer>
  );
}
