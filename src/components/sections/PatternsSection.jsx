import Section from '../ui/Section';
import { patterns } from '../../data/patterns';

function PatternCard({ pattern }) {
  return (
    <div className="pc">
      <div className="pc-icon">{pattern.icon}</div>
      <div className="pc-title">{pattern.title}</div>
      <div className="pc-desc">{pattern.desc}</div>
      <div className="pl">
        {pattern.items.map((it) => (
          <div key={it.n} className="pi">
            <div className="pi-dot" />
            <div>
              <span>{it.n}</span> — {it.d}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PatternsSection() {
  return (
    <Section
      id="patterns"
      tag="03 / Interaction Patterns"
      title="The taxonomy of AI UX"
      description="Six categories — from getting users started to keeping them in control."
    >
      <div className="pg">
        {patterns.map((p) => (
          <PatternCard key={p.title} pattern={p} />
        ))}
      </div>
    </Section>
  );
}
