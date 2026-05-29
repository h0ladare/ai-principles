import Section from '../ui/Section';
import Tag from '../ui/Tag';
import { layouts } from '../../data/layouts';
import { wireframes } from '../illustrations/Wireframes';

export default function LayoutsSection() {
  return (
    <Section
      id="layouts"
      tag="01 / Interface Layouts"
      title="Seven ways AI can live in a product"
      description="Each placement signals a different relationship between AI and the user's primary task."
    >
      <div className="lg">
        {layouts.map((l) => (
          <div key={l.k} className="lc">
            {wireframes[l.k]}
            <div className="lc-name">{l.name}</div>
            <div className="lc-desc">{l.desc}</div>
            <div className="lc-when">↳ {l.when}</div>
            <div className="tags">
              {l.tags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
