import styles from './homeQna.module.css';

export default function HomeQna() {
  return (
    <footer className={styles.fotterContainer}>
      <ul className={styles.fotterList}>
        <li className={styles.fotterItem}>
          <a className={styles.fotterButton} href="mailto:doheeee.kwak@gmail.com" target="_blank" rel="noopener noreferrer">
            문의하기
          </a>
        </li>
        /
        <li className={styles.fotterItem}>
          <a className={styles.fotterButton} href="mailto:doheeee.kwak@gmail.com" target="_blank" rel="noopener noreferrer">
            동맹 맺기
          </a>
        </li>
      </ul>
    </footer>
  );
}