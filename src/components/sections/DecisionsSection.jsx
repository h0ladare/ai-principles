import Section from '../ui/Section';
import { decisions, trustPillars } from '../../data/decisions';

function DecisionTable() {
  return (
    <div
      style={{
        background: 'var(--card)',
        borderRadius: 12,
        border: '1px solid var(--border)',
        overflow: 'hidden',
        overflowX: 'auto',
      }}
    >
      <table className="dt">
        <thead>
          <tr>
            <th>Task</th>
            <th>Layout</th>
            <th>Pattern</th>
            <th>Trust Signal</th>
          </tr>
        </thead>
        <tbody>
          {decisions.map((r) => (
            <tr key={r.task}>
              <td>{r.task}</td>
              <td>{r.layout}</td>
              <td>{r.pattern}</td>
              <td>{r.trust}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TrustFramework() {
  return (
    <div style={{ marginTop: 48 }}>
      <div className="sec-tag">Trust framework</div>
      <h3
        style={{
          fontFamily: 'var(--display)',
          fontSize: 20,
          fontWeight: 600,
          color: 'var(--text-1)',
          marginBottom: 18,
        }}
      >
        Four pillars AI products must earn
      </h3>
      <div className="tg">
        {trustPillars.map((c) => (
          <div key={c.t} className="tc">
            <div className="tc-title">{c.t}</div>
            {c.items.map((i) => (
              <div key={i} className="ti">
                <span className="ti-arrow">→</span>
                {i}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DecisionsSection() {
  return (
    <Section
      id="decisions"
      tag="06 / Decision Guide"
      title="Match task to pattern"
      description="Start with the task. Work across to layout, pattern, trust signal."
    >
      <DecisionTable />
      <TrustFramework />
    </Section>
  );
}
