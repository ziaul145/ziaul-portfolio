"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CircleAlert,
  Clock,
  LoaderCircle,
  Lock,
  MapPin,
  Send,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { socialLinks, siteConfig } from "@/data/portfolio";
import {
  contactSchema,
  type ContactApiResponse,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { EASE_SOFT } from "@/lib/utils";

type Status = "idle" | "success";

const fieldOrder = ["name", "email", "subject", "message"] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [sentName, setSentName] = useState("");
  /** Set when "Send another message" is pressed so the remounted name field can take focus. */
  const focusNameOnMount = useRef(false);
  const reduceMotion = useReducedMotion();

  // Callback refs: focus when the element actually mounts inside AnimatePresence.
  const focusSuccessHeading = useCallback((el: HTMLHeadingElement | null) => {
    if (el) {
      el.focus({ preventScroll: true });
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      company: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setFormError(null);
    clearErrors();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });

      let data: ContactApiResponse | null = null;
      try {
        data = (await response.json()) as ContactApiResponse;
      } catch {
        data = null;
      }

      if (response.ok && data?.ok) {
        const firstName = values.name.trim().split(/\s+/)[0] ?? "";
        setSentName(firstName);
        reset();
        setStatus("success");
        return;
      }

      if (data && !data.ok) {
        if (data.fieldErrors) {
          let matched = false;
          for (const field of fieldOrder) {
            const message = data.fieldErrors[field];
            if (message) {
              matched = true;
              setError(field, { type: "server", message });
            }
          }
          if (matched) {
            // The banner keeps the error announced for screen-reader users too.
            setFormError(data.error);
            return;
          }
        }
        setFormError(data.error);
        return;
      }

      setFormError(
        response.status === 429
          ? "You've sent a few messages already — please wait a little before trying again."
          : "Something went wrong while sending your message. Please try again in a moment.",
      );
    } catch {
      setFormError(
        "I couldn't reach the server. Check your connection and try again, or use one of the social links to get in touch.",
      );
    }
  };

  const startOver = () => {
    focusNameOnMount.current = true;
    setStatus("idle");
    setFormError(null);
  };

  const nameField = register("name");

  return (
    <div className="contact-shell glass">
      <aside className="contact-aside">
        <span className="kicker-dark">
          <Send aria-hidden="true" strokeWidth={1.8} />
          Let&rsquo;s connect
        </span>
        <h3 className="contact-aside-title">
          Tell me what you&rsquo;re <span className="serif">building.</span>
        </h3>
        <p className="contact-aside-text">
          Share a little about the project, the timeline and what success looks like.
          Whether it&rsquo;s a new build or a fix-up, I&rsquo;d be glad to hear about it.
        </p>

        <div className="contact-facts">
          <div className="contact-fact">
            <span className="contact-fact-icon" aria-hidden="true">
              <MapPin strokeWidth={1.8} />
            </span>
            <div>
              <div className="contact-fact-label">Based in</div>
              <div className="contact-fact-value">
                {siteConfig.location} · {siteConfig.timezone}
              </div>
            </div>
          </div>
          <div className="contact-fact">
            <span className="contact-fact-icon" aria-hidden="true">
              <Clock strokeWidth={1.8} />
            </span>
            <div>
              <div className="contact-fact-label">Working as</div>
              <div className="contact-fact-value">
                {siteConfig.role} · {siteConfig.brand}
              </div>
            </div>
          </div>
        </div>

        <div className="contact-socials">
          <div className="contact-socials-label">Find me around the web</div>
          <div className="contact-social-row">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
                aria-label={`${social.label} ${social.handle}`}
                title={social.label}
              >
                <BrandIcon name={social.id} />
              </a>
            ))}
          </div>
        </div>
      </aside>

      <div className="contact-form-wrap" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {status === "success" ? (
            <motion.div
              key="success"
              className="form-success"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE_SOFT }}
            >
              <span className="form-success-icon" aria-hidden="true">
                <Check strokeWidth={2.2} />
              </span>
              <h3
                ref={focusSuccessHeading}
                tabIndex={-1}
                className="form-success-title"
              >
                Message sent{sentName ? `, ${sentName}` : ""}.{" "}
                <span className="serif">Talk soon.</span>
              </h3>
              <p className="form-success-text">
                Thanks for reaching out — your message is on its way. I&rsquo;ll reply as
                soon as I can.
              </p>
              <button type="button" className="btn btn-glass" onClick={startOver}>
                Send another message
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={false}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE_SOFT }}
            >
              <div className="contact-form-head">
                <h3 className="contact-form-title">Send a message</h3>
                <p className="contact-form-sub">
                  All fields are required. I usually reply by email.
                </p>
              </div>

              <form className="contact-form" noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className="form-row">
                  <Field
                    id="contact-name"
                    label="Name"
                    error={errors.name?.message}
                  >
                    <input
                      id="contact-name"
                      type="text"
                      className="field-control"
                      placeholder="Your name"
                      autoComplete="name"
                      aria-invalid={errors.name ? "true" : undefined}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      {...nameField}
                      ref={(el) => {
                        nameField.ref(el);
                        if (el && focusNameOnMount.current) {
                          focusNameOnMount.current = false;
                          el.focus({ preventScroll: true });
                        }
                      }}
                    />
                  </Field>

                  <Field
                    id="contact-email"
                    label="Email"
                    error={errors.email?.message}
                  >
                    <input
                      id="contact-email"
                      type="email"
                      inputMode="email"
                      className="field-control"
                      placeholder="you@example.com"
                      autoComplete="email"
                      spellCheck={false}
                      aria-invalid={errors.email ? "true" : undefined}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      {...register("email")}
                    />
                  </Field>
                </div>

                <Field id="contact-subject" label="Subject" error={errors.subject?.message}>
                  <input
                    id="contact-subject"
                    type="text"
                    className="field-control"
                    placeholder="A quick summary — e.g. New landing page for my store"
                    autoComplete="off"
                    aria-invalid={errors.subject ? "true" : undefined}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    {...register("subject")}
                  />
                </Field>

                <Field id="contact-message" label="Message" error={errors.message?.message}>
                  <textarea
                    id="contact-message"
                    className="field-control"
                    placeholder="What are you building, and how can I help?"
                    rows={5}
                    aria-invalid={errors.message ? "true" : undefined}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    {...register("message")}
                  />
                </Field>

                {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="contact-company">Leave this field empty</label>
                  <input
                    id="contact-company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("company")}
                  />
                </div>

                {formError ? (
                  <div className="form-banner form-banner-error" role="alert">
                    <CircleAlert aria-hidden="true" strokeWidth={1.9} />
                    <span>{formError}</span>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="btn btn-primary form-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        className="form-spinner"
                        aria-hidden="true"
                        strokeWidth={2}
                      />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <Send className="btn-arrow" aria-hidden="true" strokeWidth={1.9} />
                    </>
                  )}
                </button>

                <p className="form-privacy">
                  <Lock aria-hidden="true" strokeWidth={1.8} />
                  <span>
                    Your details go straight to my inbox — never shared or added to a
                    mailing list.
                  </span>
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">
          <CircleAlert aria-hidden="true" strokeWidth={2} />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
