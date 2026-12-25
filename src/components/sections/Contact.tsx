import { MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="section section-contact" aria-labelledby="contact-title">
      <div className="container-x">
        <Reveal>
          <div className="section-head">
            <span className="kicker glass">
              <MessageCircle aria-hidden="true" strokeWidth={1.8} />
              Contact
            </span>
            <h2 id="contact-title" className="section-title">
              Have a project in mind?{" "}
              <span className="serif u-mark">Let&rsquo;s build it.</span>
            </h2>
            <p className="lede">
              Tell me a little about what you have in mind, and I&rsquo;ll get back to
              you by email.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
