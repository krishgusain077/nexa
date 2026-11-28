import illustrationUrl from '../assets/manufacturing_illustration.svg';
import styles from './Hero.module.css';

const TRUST_LABELS = [
  'PROCESS-FIRST',
  'RESPONSIVE PARTNERSHIP',
  'CLEAR NEXT STEPS',
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.panel}>
          <div className={styles.copyTop}>
            <p className={styles.kicker}>MODERN MANUFACTURING • INDIA</p>
            <h1 id="hero-title" className={styles.title}>
              Build smarter.
              <br />
              Move forward.
            </h1>
            <p className={styles.description}>
              Practical manufacturing solutions for teams ready to plan
              production, improve workflows, and take the next step.
            </p>
          </div>

          <div className={styles.media}>
            <img
              src={illustrationUrl}
              alt="Illustration of a manufacturing unit with machinery and the text Engineer. Plan. Deliver."
              width="860"
              height="590"
              className={styles.illustration}
            />
          </div>

          <div className={styles.actions}>
            <div className={styles.ctaRow}>
              <a href="#register" className={styles.primaryCta}>
                Request a consultation
              </a>
              <a href="#capabilities" className={styles.secondaryCta}>
                Explore capabilities
              </a>
            </div>

            <ul className={styles.trustList} aria-label="Key principles">
              {TRUST_LABELS.map((label) => (
                <li key={label} className={styles.trustItem}>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
