import Section from '../ui/Section';
import { antiPatterns } from '../../data/antiPatterns';
import { antiPatternVisuals } from '../illustrations/AntiPatternVisuals';

function AntiPatternCard({ item }) {
  return (
    <div className="ap">
      <div className="ap-vis">{antiPatternVisuals[item.k]}</div>
      <div className="ap-cols">
        <div className="ap-bad">
          <div className="ap-label">The mistake</div>
          <div className="ap-ttl">{item.bad}</div>
          <p>{item.badDesc}</p>
        </div>
        <div className="ap-fix">
          <div className="ap-label">The fix</div>
          <div className="ap-ttl">{item.fix}</div>
          <p>{item.fixDesc}</p>
        </div>
      </div>
    </div>
  );
}

export default function AntiPatternsSection() {
  return (
    <Section
      id="anti"
      tag="05 / Anti-Patterns"
      title="Six mistakes to avoid"
      description="Common patterns that feel reasonable in a spec but fail in production."
    >
      <div className="apg">
        {antiPatterns.map((a) => (
          <AntiPatternCard key={a.k} item={a} />
        ))}
      </div>
    </Section>
  );
}
