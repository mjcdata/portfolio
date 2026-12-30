// PermissionMatrix | v1.0: read-only reference for all six simulated permissions.
import { requests } from '../permissions';
import styles from '../case-study.module.css';

export default function PermissionMatrix() {
  return (
    <details className={styles.allPermissions}>
      <summary>All permissions</summary>
      <table className={styles.matrix} aria-label="Complete simulated permission matrix">
        <thead><tr><th scope="col">Action</th><th scope="col">Target</th><th scope="col">Decision</th><th scope="col">Boundary</th></tr></thead>
        <tbody>{requests.map((request) => (
          <tr key={request.id}><td>{request.label}</td><td>{request.target}</td>
            <td className={request.allowed ? styles.allowedText : styles.blockedText}>{request.allowed ? 'Allowed' : 'Blocked'}</td><td>{request.reason}</td></tr>
        ))}</tbody>
      </table>
    </details>
  );
}
