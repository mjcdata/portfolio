// TestEvidence | v1.0: distinguishes observed outcomes from separate simulated test suites.
import styles from '../case-study.module.css';

const evidence = [
  { type: 'Simulated · Permissions', count: '19/19', title: 'Policy checks passed', description: 'Fictional resources and permission rules.' },
  { type: 'Simulated · Interactive lab', count: '14/14', title: 'Automated checks passed', description: 'Six decisions, category grouping and route checks.' },
  { type: 'Offline · Engineering task', count: '29/29', title: 'Reporting prototype tests passed', description: 'Simulated delivery and owner approval.' },
];

export default function TestEvidence() {
  return (
    <>
      <section className={styles.case}>
        <h2>How did we verify it?</h2>
        <ul className={styles.checks}>
          <li><span aria-hidden="true">✓</span> Project files and public web access</li>
          <li><span aria-hidden="true">✓</span> Private resources and admin access blocked</li>
          <li><span aria-hidden="true">✓</span> Retested after restarts</li>
        </ul>
      </section>
      <section className={styles.section}>
        <h2>What did we test?</h2>
        <div className={styles.cards}>
          {evidence.map(item => <article key={item.type} className={styles.proof}>
            <span>{item.type}</span><strong>{item.count}</strong><h3>{item.title}</h3><p>{item.description}</p>
          </article>)}
        </div>
      </section>
    </>
  );
}
