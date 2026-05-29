import Section from '../ui/Section';
import { principles } from '../../data/principles';
import { principleVisuals } from '../illustrations/PrincipleVisuals';

function PrincipleCard({ principle }) {
  return (
    <div className="prc">
      <div className="prc-vis">{principleVisuals[principle.num]}</div>
      <div className="prc-content">
        <div className="prc-num">{principle.num}</div>
        <div className="prc-title">{principle.title}</div>
        <div className="prc-body">{principle.body}</div>
        <div className="prc-do">✓ {principle.good}</div>
        <div className="prc-dont">✗ {principle.bad}</div>
      </div>
    </div>
  );
}

export default function PrinciplesSection() {
  return (
    <Section
      id="principles"
      tag="04 / Design Principles"
      title="Ten rules that hold"
      description="Distilled from Google PAIR, Microsoft HAX, NN/g, Smashing Magazine, and ACM research."
    >
      <div className="prg">
        {principles.map((p) => (
          <PrincipleCard key={p.num} principle={p} />
        ))}
      </div>
    </Section>
  );
}
