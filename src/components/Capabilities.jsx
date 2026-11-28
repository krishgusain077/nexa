import styles from './Capabilities.module.css';

const CAPABILITIES = [
  {
    id: 'production-planning',
    title: 'Production planning',
    description: 'Map the right sequence for each project.',
  },
  {
    id: 'workflow-improvement',
    title: 'Workflow improvement',
    description: 'Spot friction and simplify handoffs.',
  },
  {
    id: 'engineering-support',
    title: 'Engineering support',
    description: 'Turn requirements into practical actions.',
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className={styles.section}
    >
      <div className={styles.container}>
        <h2 id="capabilities-title" className={styles.heading}>
          Capabilities that fit the work
        </h2>
        <div className={styles.grid}>
          {CAPABILITIES.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.iconCircle} aria-hidden="true" />
                <h3 className={styles.cardTitle}>{item.title}</h3>
              </div>
              <p className={styles.cardDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
