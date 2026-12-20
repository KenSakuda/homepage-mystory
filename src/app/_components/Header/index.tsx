"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  corporateLinks,
  insightLinks,
  serviceGroups,
  strengthLinks,
} from "@/app/_libs/renewal-navigation";
import styles from "./index.module.css";
import HamburgerButton from "./HamburgerButton";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPanel(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const resize = () => {
      if (window.innerWidth > 1000) setMenuOpen(false);
    };
    window.addEventListener("resize", resize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("resize", resize);
    };
  }, [menuOpen]);

  const toggle = (id: string) =>
    setOpenPanel((previous) => (previous === id ? null : id));
  return (
    <header
      className={styles.header}
      onMouseLeave={() => setOpenPanel(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setOpenPanel(null);
      }}
    >
      <div className={styles.topBar}>
        <div className={styles.topInner}>
          <span>株式会社MyStory</span>
          <nav aria-label="企業情報">
            {corporateLinks.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className={styles.logoNav}>
        <Link
          href="/"
          className={styles.logo}
          onClick={() => setOpenPanel(null)}
        >
          <Image
            src="/logo_mystory.jpg"
            alt="MyStory"
            width={200}
            height={40}
            priority
          />
        </Link>
        <nav className={styles.mainNav} aria-label="グローバルナビゲーション">
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <button
                type="button"
                className={styles.navTrigger}
                aria-expanded={openPanel === "services"}
                aria-controls="desktop-services"
                onClick={() => toggle("services")}
                onMouseEnter={() => setOpenPanel("services")}
              >
                事業・サービス <span aria-hidden="true">⌄</span>
              </button>
              <div
                id="desktop-services"
                hidden={openPanel !== "services"}
                className={styles.serviceDropdown}
              >
                <div className={styles.serviceGrid}>
                  {serviceGroups.map((group) => (
                    <section key={group.href} className={styles.serviceGroup}>
                      <Link
                        href={group.href}
                        onClick={() => setOpenPanel(null)}
                        className={styles.serviceGroupTitle}
                      >
                        {group.title} <span aria-hidden="true">→</span>
                      </Link>
                      <ul>
                        {group.links.map((item, i) => (
                          <li key={item.href + i}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenPanel(null)}
                            >
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            </li>
            <li className={styles.navItem}>
              <Link
                className={styles.navTrigger}
                href="/#challenges"
                onMouseEnter={() => setOpenPanel(null)}
              >
                課題から探す
              </Link>
            </li>
            {[
              { id: "strength", title: "強み・事例", links: strengthLinks },
              { id: "insights", title: "知見・資料", links: insightLinks },
            ].map((group) => (
              <li className={styles.navItem} key={group.id}>
                <button
                  type="button"
                  className={styles.navTrigger}
                  aria-expanded={openPanel === group.id}
                  aria-controls={`desktop-${group.id}`}
                  onClick={() => toggle(group.id)}
                  onMouseEnter={() => setOpenPanel(group.id)}
                >
                  {group.title} <span aria-hidden="true">⌄</span>
                </button>
                <div
                  className={styles.simpleDropdown}
                  hidden={openPanel !== group.id}
                  id={`desktop-${group.id}`}
                >
                  <ul>
                    {group.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenPanel(null)}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.desktopActions}>
          <Link href="/document" className={styles.docButton}>
            会社紹介資料
          </Link>
          <Link href="/contact" className={styles.contactButton}>
            ご相談
          </Link>
        </div>
        <div className={styles.hamburger}>
          <HamburgerButton open={menuOpen} setOpen={setMenuOpen} />
        </div>
      </div>
      {menuOpen && <MobileMenu setOpen={setMenuOpen} />}
    </header>
  );
}
