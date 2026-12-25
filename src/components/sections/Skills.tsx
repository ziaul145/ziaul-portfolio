import { Code2, Server, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TechGlyph } from "@/components/ui/TechGlyph";
import { skillGroups } from "@/data/portfolio";
import type { CSSProperties } from "react";

const groupIcons = {
  code: Code2,
  server: Server,
} as const;

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container-x">
        <Reveal>
          <div className="section-head">
            <span className="kicker glass">
              <Sparkles aria-hidden="true" strokeWidth={1.8} />
              Skills
            </span>
            <h2 id="skills-title" className="section-title">
              Tools I <span className="serif u-mark">work with</span>
            </h2>
            <p className="lede">
              The tools I reach for to design interfaces, wire up data and ship reliable
              websites.
            </p>
          </div>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = groupIcons[group.icon];

            return (
              <Reveal key={group.id} delay={groupIndex * 0.08}>
                <div className="skill-group glass">
                  <div className="skill-group-head">
                    <span className="skill-group-icon" aria-hidden="true">
                      <GroupIcon strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3 className="skill-group-title">{group.title}</h3>
                      <p className="skill-group-blurb">{group.blurb}</p>
                    </div>
                    <span className="skill-group-count">
                      {group.skills.length} tools
                    </span>
                  </div>

                  <ul className="skills-tiles">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="skill-tile"
                        style={
                          {
                            "--tint-from": skill.tint.from,
                            "--tint-to": skill.tint.to,
                            "--tint-ink": skill.tint.ink,
                          } as CSSProperties
                        }
                      >
                        <span className="skill-chip" aria-hidden="true">
                          <TechGlyph glyph={skill.glyph} />
                        </span>
                        <span className="skill-text">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-note">{skill.note}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <p className="skills-footnote">
            <Sparkles aria-hidden="true" strokeWidth={1.8} />
            <span>
              A frontend-first toolkit with backend range — enough to take an idea from
              interface to working product.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
