import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/portfolio";

export function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container-x">
        <Reveal>
          <div className="ink-panel">
            <div className="services-layout">
              <div className="services-intro">
                <span className="kicker-dark">
                  <Layers aria-hidden="true" strokeWidth={1.8} />
                  Services
                </span>
                <h2 id="services-title" className="section-title">
                  What I can <span className="serif">build for you</span>
                </h2>
                <p className="lede">
                  From first pixel to production, I help turn ideas into fast, thoughtful
                  web experiences — whether that&rsquo;s a storefront, an app, or a site
                  that finally works on every screen.
                </p>
                <div className="services-actions">
                  <a href="#contact" className="btn btn-light btn-lg">
                    Start a project
                    <ArrowRight
                      className="btn-arrow"
                      aria-hidden="true"
                      strokeWidth={1.9}
                    />
                  </a>
                </div>
              </div>

              <ol className="services-grid">
                {services.map((service) => (
                  <li key={service.index} className="service-item">
                    <span className="service-index" aria-hidden="true">
                      {service.index}
                    </span>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                    {service.external ? (
                      <a
                        href={service.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="service-link"
                      >
                        {service.link.label}
                        <ArrowUpRight aria-hidden="true" strokeWidth={2} />
                      </a>
                    ) : (
                      <a href={service.link.href} className="service-link">
                        {service.link.label}
                        <ArrowRight aria-hidden="true" strokeWidth={2} />
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
