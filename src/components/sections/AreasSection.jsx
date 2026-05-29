import Section from '../ui/Section';
import { fiveAreas } from '../../data/fiveAreas';

export default function AreasSection() {
  return (
    <Section
      id="areas"
      tag="02 / The Five Areas of AI UX"
      title="Every AI feature has five design surfaces"
      description="From Vitaly Friedman's framework — the areas you need to shape. Ignoring any one creates a gap users will feel."
    >
      <div className="area-grid">
        {fiveAreas.map((a, i) => (
          <div key={a.title} className="area">
            <div className="area-num">{i + 1}</div>
            <div className="area-body">
              <div className="area-title">
                {a.title}{' '}
                <span style={{ color: 'var(--text-4)', fontWeight: 400, fontSize: 13 }}>
                  — {a.sub}
                </span>
              </div>
              <div className="area-desc">{a.desc}</div>
              <div className="area-insight">
                <strong>In the wild:</strong> {a.insight}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
