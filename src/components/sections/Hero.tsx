import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Lock,
  MapPin,
  Sparkles,
} from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { socialLinks, siteConfig } from "@/data/portfolio";
import { delayVar } from "@/lib/utils";

const heroPoints = [
  "Responsive websites & web apps",
  "React, Vue & modern JavaScript",
  "Performance-minded, accessible builds",
];

const featuredUrl = "nepal-unique-collection.vercel.app";
const featuredHref = "https://nepal-unique-collection.vercel.app/";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container-x">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="kicker glass hero-badge kin" style={delayVar(40)}>
              <Sparkles aria-hidden="true" strokeWidth={1.8} />
              Frontend Developer · Nepal
            </span>

            <h1 id="hero-title" className="hero-title">
              <span className="line kin" style={delayVar(110)}>
                Hi, I&rsquo;m Ziaul.
              </span>
              <span className="line kin" style={delayVar(190)}>
                I build interfaces
              </span>
              <span className="line kin" style={delayVar(270)}>
                that{" "}
                <span className="serif">
                  <span className="u-mark">feel effortless.</span>
                </span>
              </span>
            </h1>

            <p className="hero-lede kin" style={delayVar(360)}>
              I turn ideas and designs into fast, responsive, accessible websites — with
              clean front-end code and a sharp eye for the details that make a product
              feel right.
            </p>

            <div className="hero-actions kin" style={delayVar(440)}>
              <a href="#projects" className="btn btn-primary btn-lg">
                Explore my work
                <ArrowRight className="btn-arrow" aria-hidden="true" strokeWidth={1.9} />
              </a>
              <a href="#contact" className="btn btn-glass btn-lg">
                Start a project
              </a>
            </div>

            <div className="hero-socials kin" style={delayVar(520)}>
              <span className="hero-socials-label">Find me on</span>
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label={`${social.label} — ${social.handle}`}
                  title={`${social.label} · ${social.handle}`}
                >
                  <BrandIcon name={social.id} />
                </a>
              ))}
            </div>
          </div>

          <aside
            className="hero-card glass kin"
            style={delayVar(340)}
            aria-label="A quick introduction"
          >
            <div className="hero-card-head">
              <img
                src="/images/ziaul-avatar.webp"
                alt="Portrait of MD Ziaul Ansari"
                width={46}
                height={46}
                className="hero-avatar"
              />
              <div className="hero-id">
                <div className="hero-name">MD Ziaul Ansari</div>
                <div className="hero-role">Frontend Developer · DevZiaul</div>
              </div>
              <span className="tag hero-card-badge">Frontend</span>
            </div>

            <p className="hero-card-title">
              Clean code, considered pixels, and interfaces{" "}
              <span className="serif">people enjoy using.</span>
            </p>

            <ul className="hero-points">
              {heroPoints.map((point) => (
                <li key={point}>
                  <span className="hero-point-check" aria-hidden="true">
                    <Check strokeWidth={3} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="hero-ribbon">
              <span className="hero-ribbon-label">This portfolio runs on</span>
              <span className="hero-ribbon-value">Next.js · TypeScript</span>
            </div>

            <div className="hero-card-actions">
              <a href="#contact" className="btn btn-primary">
                Start a project
                <ArrowRight className="btn-arrow" aria-hidden="true" strokeWidth={1.9} />
              </a>
              <a
                href={siteConfig.cvUrl}
                className="btn btn-glass"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download aria-hidden="true" strokeWidth={1.9} />
                Download CV
              </a>
            </div>

            <p className="hero-card-foot">
              <MapPin aria-hidden="true" strokeWidth={1.9} />
              <span>Based in Nepal · Working with teams remotely</span>
            </p>
          </aside>
        </div>

        <div className="showcase glass kin" style={delayVar(560)}>
          <div className="showcase-stage">
            <div className="showcase-window">
              <div className="browser-bar" aria-hidden="true">
                <span className="browser-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="browser-url">
                  <Lock strokeWidth={2.2} />
                  {featuredUrl}
                </span>
                <span className="browser-spacer" />
              </div>

              <div className="showcase-screen">
                <img
                  src="/images/projects/nepal-desktop.webp"
                  alt="Nepal Unique Collection homepage — a pastel green hero banner featuring a bridal dupatta, with product categories below."
                  width={1440}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>

            <div className="showcase-phone" aria-hidden="true">
              <div className="showcase-phone-screen">
                <img
                  src="/images/projects/nepal-mobile.webp"
                  alt=""
                  width={468}
                  height={833}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="showcase-meta">
            <div className="showcase-caption">
              <div className="showcase-caption-title">
                Featured — Nepal Unique Collection
              </div>
              <div className="showcase-caption-sub">React JS · Node.js · E-commerce</div>
            </div>
            <a
              href={featuredHref}
              target="_blank"
              rel="noopener noreferrer"
              className="showcase-link"
            >
              Visit live site
              <ArrowUpRight aria-hidden="true" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
