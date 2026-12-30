// ArchitectureDiagram | v1.0
// Renders a simulated policy route without executing any real action.
import styles from '../case-study.module.css';

export default function ArchitectureDiagram({ request }) {
  const route = request?.route;

  function nodeClass(base, id) {
    if (route?.stop?.includes(id)) return base + ' ' + styles.stop;
    if (route?.pass?.includes(id) || (request && id === 'agent')) return base + ' ' + styles.pass;
    return base;
  }

  return (
    <div className={styles.diagram} aria-label="Agent in isolated workspace, network boundary, development server, and protected resources">
      <div className={nodeClass(styles.zone, 'vm')}>
        <div className={styles.zone_label}>ISOLATED WORKSPACE</div>
        <div className={nodeClass(styles.node, 'agent')}>
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="6" y="12" width="36" height="25" rx="5" />
            <path d="M24 12V5m-8 20h1m14 0h1M17 32h14M10 40h28" />
          </svg>
          <strong>AI agent</strong>
          <small>Model + tools</small>
        </div>
        <div className={nodeClass(styles.ownfiles, 'files')}>Project files</div>
      </div>
      <div className={styles.gate_wrap}>
        <div className={nodeClass(styles.edge, 'edge1')} />
        <div className={nodeClass(styles.gate, 'gate')}>
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M24 4L40 11v13c0 10-9 16-16 20C17 40 8 34 8 24V11Z" />
            <path d="m17 24 5 5 10-12" />
          </svg>
          <strong>Firewall</strong>
          <small>Network boundary</small>
        </div>
        <div className={nodeClass(styles.edge, 'edge2')} />
      </div>
      <div className={styles.destinations}>
        <div className={nodeClass(styles.node, 'server')}>
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="7" y="7" width="34" height="14" rx="3" />
            <rect x="7" y="27" width="34" height="14" rx="3" />
            <path d="M14 14h2m5 0h13M14 34h2m5 0h13" />
          </svg>
          <strong>Development server</strong>
          <small>Raspberry Pi · Nonadmin account</small>
        </div>
        <div className={nodeClass(styles.node, 'web')}>
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="18" />
            <ellipse cx="24" cy="24" rx="8" ry="18" />
            <path d="M6 24h36" />
          </svg>
          <strong>Public internet</strong>
          <small>Approved access</small>
        </div>
      </div>
      <div className={nodeClass(styles.protected, 'protected')}>
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="10" y="21" width="28" height="21" rx="4" />
          <path d="M16 21v-8a8 8 0 0 1 16 0v8m-8 8v5" />
        </svg>
        <div>
          <strong>Private resources</strong>
          <small>Personal files · Owner administration</small>
        </div>
        <span className={styles.denied_badge}>BLOCKED</span>
      </div>
    </div>
  );
}
