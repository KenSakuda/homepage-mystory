"use client";
import Link from "next/link";
import {
  corporateLinks,
  insightLinks,
  serviceGroups,
  strengthLinks,
} from "@/app/_libs/renewal-navigation";
import styles from "./index.module.css";
type Props = { setOpen: (open: boolean) => void };
export default function MobileMenu({ setOpen }: Props) {
  const close = () => setOpen(false);
  return (
    <nav
      className={styles.mobileMenu}
      aria-label="モバイルナビゲーション"
      id="mobile-navigation"
    >
      <Link href="/#challenges" className={styles.mobileLead} onClick={close}>
        課題から探す →
      </Link>
      <p className={styles.mobileLabel}>事業・サービス</p>
      {serviceGroups.map((group) => (
        <details key={group.href}>
          <summary>{group.title}</summary>
          <ul>
            <li>
              <Link href={group.href} onClick={close}>
                事業概要 →
              </Link>
            </li>
            {group.links.map((item, i) => (
              <li key={item.href + i}>
                <Link href={item.href} onClick={close}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
      {[
        { title: "強み・事例", links: strengthLinks },
        { title: "知見・資料", links: insightLinks },
        { title: "企業情報", links: corporateLinks },
      ].map((group) => (
        <details key={group.title}>
          <summary>{group.title}</summary>
          <ul>
            {group.links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
      <div className={styles.mobileActions}>
        <Link href="/document" className={styles.docButton} onClick={close}>
          会社紹介資料
        </Link>
        <Link href="/contact" className={styles.contactButton} onClick={close}>
          ご相談
        </Link>
      </div>
    </nav>
  );
}
