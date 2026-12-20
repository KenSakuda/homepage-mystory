"use client";
import styles from "./index.module.css";
type Props = { open: boolean; setOpen: (open: boolean) => void };
export default function HamburgerButton({ open, setOpen }: Props) {
  return (
    <button
      type="button"
      className={styles.hamburgerButton}
      aria-expanded={open}
      aria-controls="mobile-navigation"
      aria-label={open ? "メニューを閉じる" : "メニューを開く"}
      onClick={() => setOpen(!open)}
    >
      <span aria-hidden="true">{open ? "×" : "☰"}</span>
    </button>
  );
}
