// Secure Agent Execution | v1.0
// Renders the approved portfolio case study inside the existing site layout.
import InteractiveLab from './components/InteractiveLab';
import TestEvidence from './components/TestEvidence';
import AgentWorkflow from './components/AgentWorkflow';
import styles from './case-study.module.css';

export const metadata = {
  title: 'Secure Agent Execution | Malcolm Connor',
  description: 'How can AI agents execute useful tasks safely without unrestricted access to sensitive systems?',
  openGraph: { images: ['/images/secure-agent-execution.svg'] },
};

export default function Page() {
  return (
    <article className={styles.caseStudy}>
      <div className={styles.content}>
        <header className={styles.intro}>
          <h1>Secure Agent Execution</h1>
          <p>How can AI agents execute useful tasks safely without unrestricted access to sensitive systems?</p>
        </header>
        <InteractiveLab />
        <TestEvidence />
        <AgentWorkflow />
        <p className={styles.caption}>Not a comprehensive security audit. Privileged action mediation remains future work.</p>
      </div>
    </article>
  );
}
