'use client';

// InteractiveLab | v1.0: shares the selected simulated decision between diagram and controls.
import { useRef, useState } from 'react';
import { evaluate } from '../permissions';
import ArchitectureDiagram from './ArchitectureDiagram';
import PermissionTests from './PermissionTests';
import PermissionMatrix from './PermissionMatrix';
import styles from '../case-study.module.css';

export default function InteractiveLab() {
  const [category, setCategory] = useState('workspace');
  const [selectedId, setSelectedId] = useState(null);
  const lab = useRef(null);
  const request = evaluate(selectedId);

  function selectCategory(id) {
    setCategory(id);
    setSelectedId(null);
  }

  function selectTest(id) {
    const next = evaluate(id);
    if (!next || next.category !== category) return;
    setSelectedId(id);
    if (lab.current?.getBoundingClientRect().top < 0) {
      lab.current.scrollIntoView({ block: 'start', behavior: 'auto' });
    }
  }

  return (
    <>
      <section ref={lab} className={styles.lab} aria-label="Interactive architecture diagram">
        <header className={styles.diagramHeader}><strong>Execution architecture</strong><span>Interactive simulation</span></header>
        <ArchitectureDiagram request={request} />
        <div className={styles.interaction}>
          <div className={styles.result} aria-live="polite">
            <span className={[styles.verdict, request ? request.allowed ? styles.allowed : styles.blocked : ''].join(' ')}>
              {request ? request.allowed ? 'Allowed' : 'Blocked' : 'Ready'}
            </span>
            <div className={styles.resultText}>
              <p>{request ? request.label + ' · ' + request.target : 'Choose a test below'}</p>
              {request ? <small>{request.reason}</small> : null}
            </div>
            <button type="button" className={styles.reset} onClick={() => setSelectedId(null)}>Reset</button>
          </div>
          <PermissionTests category={category} selectedId={selectedId} onCategory={selectCategory} onTest={selectTest} />
        </div>
      </section>
      <p className={styles.caption}>Simulation only. No device connections or commands.</p>
      <PermissionMatrix />
    </>
  );
}
