"use client";

import styles from "./homeQna.module.css";

export default function HomeQna({ isBannerOpen = false, onBannerToggle }) {
  return (
    <footer className={styles.fotterContainer}>
      <ul className={styles.fotterList}>
        <li className={styles.fotterItem}>
          <a
            className={styles.fotterButton}
            href="mailto:doheeee.kwak@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            문의하기
          </a>
        </li>
        /
        <li className={styles.fotterItem}>
          <button
            className={styles.fotterButton}
            type="button"
            aria-expanded={isBannerOpen}
            aria-label={isBannerOpen ? "배너 닫기" : "배너 보기"}
            onClick={onBannerToggle}
          >
            {isBannerOpen ? "좀 더 지켜보기" : "동맹 신청"}
          </button>
        </li>
        {isBannerOpen ? (
          <>
            /
            <li className={styles.fotterItem}>
              <a
                className={styles.fotterButton}
                href="mailto:doheeee.kwak@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                동맹 신청서 작성
              </a>
            </li>
          </>
        ) : null}
      </ul>
    </footer>
  );
}
