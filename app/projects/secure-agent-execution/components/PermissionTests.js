// PermissionTests | v1.0: displays the selected category and its two simulated actions.
import { categories, requestsForCategory } from '../permissions';
import styles from '../case-study.module.css';

export default function PermissionTests({ category, selectedId, onCategory, onTest }) {
  return (
    <>
      <div className={styles.categories} role="group" aria-label="Choose test category">
        {categories.map((item) => (
          <button key={item.id} type="button" aria-pressed={category === item.id}
            className={styles.categoryButton} onClick={() => onCategory(item.id)}>{item.label}</button>
        ))}
      </div>
      <div className={styles.tests} aria-label="Available permission tests">
        {requestsForCategory(category).map((request) => (
          <div key={request.id} className={[styles.testRow, selectedId === request.id ? styles.selected : ''].join(' ')}>
            <button type="button" className={styles.testButton} aria-label={'Test ' + request.label}
              aria-pressed={selectedId === request.id} onClick={() => onTest(request.id)}>Test</button>
            <div className={styles.testInfo}><strong>{request.label}</strong><small>{request.target} · {request.reason}</small></div>
            <span className={request.allowed ? styles.allowedText : styles.blockedText}>{request.allowed ? 'Allowed' : 'Blocked'}</span>
          </div>
        ))}
      </div>
    </>
  );
}
