import { ArrowRight, Download, MapPin, UserRound } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/portfolio";

const facts = [
  { label: "Role", value: siteConfig.role },
  { label: "Focus", value: "React, Vue & modern JS" },
  { label: "Based in", value: siteConfig.location },
];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-x">
        <div className="about-grid">
          <Reveal className="about-visual">
            <div className="about-frame glass">
              <div className="about-media">
                <img
                  src="/images/ziaul-portrait.webp"
                  alt="MD Ziaul Ansari, Frontend Developer, wearing a light blue blazer against a neutral gray backdrop."
                  width={920}
                  height={1025}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 960px) 420px, 460px"
                />
              </div>
            </div>
            <span className="about-chip">
              <MapPin aria-hidden="true" strokeWidth={2} />
              Based in Nepal
            </span>
          </Reveal>

          <Reveal className="about-copy" delay={0.1}>
            <span className="kicker glass">
              <UserRound aria-hidden="true" strokeWidth={1.8} />
              About me
            </span>
            <h2 id="about-title" className="section-title">
              A frontend developer <span className="serif">based in Nepal.</span>
            </h2>
            <div className="about-text">
              <p>
                Hi! I&rsquo;m Md Ziaul Ansari, a passionate Frontend Developer with a focus
                on building responsive, user-friendly, and modern web interfaces.
              </p>
              <p>
                I love turning complex problems into elegant code using HTML, CSS,
                JavaScript, and frameworks like React. With a strong eye for design and
                performance, I make sure every pixel has a purpose. Always learning,
                always coding — I&rsquo;m here to create meaningful digital experiences.
              </p>
            </div>

            <dl className="about-facts">
              {facts.map((fact) => (
                <div key={fact.label} className="about-fact">
                  <dt className="about-fact-label">{fact.label}</dt>
                  <dd className="about-fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="about-actions">
              <a
                href={siteConfig.cvUrl}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download aria-hidden="true" strokeWidth={1.9} />
                Download CV
              </a>
              <a href="#contact" className="btn btn-glass">
                Let&rsquo;s talk
                <ArrowRight className="btn-arrow" aria-hidden="true" strokeWidth={1.9} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
