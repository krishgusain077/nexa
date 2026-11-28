import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © 2026 Nexa Manufacturing · Industrial solutions
        </p>
        <nav aria-label="Footer" className={styles.links}>
          <a href="#privacy" className={styles.link}>
            Privacy
          </a>
          <span aria-hidden="true" className={styles.separator}>
            •
          </span>
          <a href="#register" className={styles.link}>
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
