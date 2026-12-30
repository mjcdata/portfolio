// AgentWorkflow | v1.0: describes the three stages of bounded agent work.
import styles from '../case-study.module.css';

const steps = [
  ['Assign a bounded outcome', 'Task · tools · stopping point'],
  ['Build and verify in isolation', 'Synthetic data · repeatable tests'],
  ['Owner reviews promotion', 'Evidence · approval · rollback'],
];

export default function AgentWorkflow() {
  return (
    <section className={styles.section}>
      <h2>How does it work?</h2>
      <ol className={styles.cards}>
        {steps.map(([title, description], index) => <li key={title} className={styles.step}>
          <span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p>
        </li>)}
      </ol>
    </section>
  );
}
