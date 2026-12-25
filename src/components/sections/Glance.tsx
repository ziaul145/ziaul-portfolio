import { stats } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

/**
 * "At a glance" — a compact, scannable strip of facts about the work.
 * Every value is derived from the content further down the page.
 */
export function Glance() {
  return (
    <section className="glance" aria-labelledby="glance-title">
      <div className="container-x">
        <h2 id="glance-title" className="sr-only-text">
          At a glance
        </h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05} className="stat-card glass">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <p className="stat-caption">{stat.caption}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
