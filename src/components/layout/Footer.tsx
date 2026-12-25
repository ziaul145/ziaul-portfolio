import { ArrowUpRight, Download } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { BrandMark } from "@/components/ui/BrandMark";
import { CopyrightYear } from "@/components/ui/CopyrightYear";
import { navItems, projects, siteConfig, socialLinks } from "@/data/portfolio";

const FOOTER_YEAR_FALLBACK = 2026;

export function Footer() {
  const workLinks = projects.map((project) => {
    if (project.live) {
      return {
        key: project.slug,
        label: project.title,
        href: project.live.href,
        external: true,
      };
    }
    return {
      key: project.slug,
      label: project.title,
      href: project.code?.href ?? "#projects",
      external: Boolean(project.code),
    };
  });

  return (
    <footer className="site-footer">
      <div className="container-x">
        <div className="footer-card glass">
          <div className="footer-brand">
            <a href="#home" className="brand" aria-label="DevZiaul — back to top">
              <BrandMark />
              <span className="brand-name">{siteConfig.brand}</span>
            </a>
            <p className="footer-brand-text">
              Frontend Developer from Nepal, building fast, responsive and accessible
              websites and web apps with clean, considered code.
            </p>
            <span className="footer-brand-meta">Based in Nepal · Working remotely</span>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Work</h3>
            <ul className="footer-list">
              {workLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="footer-link"
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                    {link.external ? (
                      <ArrowUpRight className="footer-brand-icon" aria-hidden="true" strokeWidth={2} />
                    ) : null}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.cvUrl}
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                  <Download aria-hidden="true" strokeWidth={2} />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-col-connect">
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-list footer-list-connect">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                    aria-label={`${social.label} — ${social.handle}`}
                  >
                    <BrandIcon name={social.id} className="footer-brand-icon" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <span>
            © <CopyrightYear fallback={FOOTER_YEAR_FALLBACK} /> {siteConfig.name}. All
            rights reserved.
          </span>
          <span>
            Designed &amp; built by {siteConfig.brand} ·{" "}
            <a href="#home">Back to top ↑</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
