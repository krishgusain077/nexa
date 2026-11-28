import styles from './Approach.module.css';

const STEPS = [
  {
    number: 1,
    title: 'Assess',
    description: 'Understand your objectives and constraints.',
  },
  {
    number: 2,
    title: 'Plan',
    description: 'Map practical steps, ownership, and milestones.',
  },
  {
    number: 3,
    title: 'Deliver',
    description: 'Share a clear action plan for the next phase.',
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className={styles.section}
    >
      <div className={styles.container}>
        <h2 id="approach-title" className={styles.heading}>
          Our approach
        </h2>
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.number} className={styles.step}>
              <div className={styles.stepHeader}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {step.number}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
              </div>
              <p className={styles.stepDescription}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
