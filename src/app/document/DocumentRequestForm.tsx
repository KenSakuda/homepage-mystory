"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const roles = [
  "経営者・役員",
  "部長クラス",
  "課長クラス",
  "主任・係長クラス",
  "一般社員",
  "その他",
];

function Required() {
  return <span className={styles.required}>必須</span>;
}

export default function DocumentRequestForm() {
  const [consented, setConsented] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      const data = Object.fromEntries(new FormData(form));
      const response = await fetch("/api/document-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: consented }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(
          typeof result.error === "string"
            ? result.error
            : "送信できませんでした。時間をおいてお試しください。",
        );
        return;
      }
      form.reset();
      setSuccess(true);
    } catch {
      setError("通信エラーが発生しました。時間をおいてお試しください。");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  if (success) {
    return (
      <div className={styles.formPanel}>
        <div className={styles.success} role="status">
          <h3>お申し込みありがとうございます。</h3>
          <p>以下のボタンから会社紹介資料をご覧いただけます。</p>
          <a
            href="/renewal/company-introduction.pdf"
            download
            className={styles.submit}
          >
            PDFをダウンロード <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formPanel}>
      <form className={styles.form} onSubmit={onSubmit} aria-busy={busy}>
        <fieldset className={styles.nameField}>
          <legend>
            お名前 <Required />
          </legend>
          <div className={styles.nameRow}>
            <div>
              <label htmlFor="document-lastname">姓</label>
              <input
                id="document-lastname"
                name="lastname"
                autoComplete="family-name"
                placeholder="例：山田"
                maxLength={80}
                required
              />
            </div>
            <div>
              <label htmlFor="document-firstname">名</label>
              <input
                id="document-firstname"
                name="firstname"
                autoComplete="given-name"
                placeholder="例：太郎"
                maxLength={80}
                required
              />
            </div>
          </div>
        </fieldset>
        <div className={styles.field}>
          <label htmlFor="document-company">
            会社名 <Required />
          </label>
          <input
            id="document-company"
            name="company"
            autoComplete="organization"
            placeholder="例：株式会社MyStory"
            maxLength={180}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="document-department">
            部署 <Required />
          </label>
          <input
            id="document-department"
            name="department"
            placeholder="例：人事部"
            maxLength={120}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="document-jobtitle">
            役職 <Required />
          </label>
          <select
            id="document-jobtitle"
            name="jobtitle"
            defaultValue=""
            required
          >
            <option value="" disabled>
              選択してください
            </option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="document-email">
            メールアドレス <Required />
          </label>
          <input
            type="email"
            id="document-email"
            name="email"
            autoComplete="email"
            placeholder="例：mail@example.com"
            maxLength={254}
            aria-describedby="document-email-note"
            required
          />
          <p id="document-email-note" className={styles.hint}>
            会社のメールアドレスをご入力ください。
          </p>
        </div>
        <div className={styles.field}>
          <label htmlFor="document-phone">
            電話番号 <Required />
          </label>
          <input
            type="tel"
            id="document-phone"
            name="phone"
            autoComplete="tel"
            placeholder="例：09012345678"
            maxLength={32}
            aria-describedby="document-phone-note"
            required
          />
          <p id="document-phone-note" className={styles.hint}>
            携帯電話・代表電話のいずれでも構いません。
          </p>
        </div>
        <div className={styles.privacy}>
          <p id="document-privacy">
            個人情報の取り扱い <Required />
          </p>
          <Link
            href="/privacypolicy"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.privacyLink}
          >
            プライバシーポリシーを確認する <span aria-hidden="true">↗</span>
          </Link>
          <label className={styles.consent} htmlFor="document-consent">
            <input
              id="document-consent"
              type="checkbox"
              name="consent"
              required
              checked={consented}
              onChange={(event) => setConsented(event.target.checked)}
              aria-describedby="document-privacy"
            />
            <span>プライバシーポリシーに同意する</span>
          </label>
        </div>
        {/* フォーム利用者には表示されないスパム対策用の入力欄 */}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="document-website">Webサイト</label>
          <input
            id="document-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <button
          className={styles.submit}
          type="submit"
          disabled={busy || !consented}
        >
          {busy ? "送信中…" : "資料を受け取る"}{" "}
          <span aria-hidden="true">→</span>
        </button>
      </form>
    </div>
  );
}
