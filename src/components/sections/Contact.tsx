"use client";

import { useState, useCallback } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";
type CopyField = "email" | "phone";

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [apiError, setApiError] = useState<string>("");
  const [copied, setCopied] = useState<CopyField | null>(null);

  const copy = useCallback(async (field: CopyField, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => {
        setCopied((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      // Clipboard unavailable — keep button idle.
    }
  }, []);

  const validate = useCallback((data: FormState): FormErrors => {
    const errs: FormErrors = {};
    if (!data.name.trim()) errs.name = "Name is required";
    if (!data.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Enter a valid email";
    if (!data.message.trim()) errs.message = "Message is required";
    else if (data.message.trim().length < 10) errs.message = "Message must be at least 10 characters";
    return errs;
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("loading");
    setApiError("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `New Portfolio Message from ${form.name}`,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        setStatus("error");
        setApiError(data.message || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setApiError("Network error. Please check your connection and try again.");
    }
  }, [form, validate]);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (apiError) setApiError("");
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHeading
          index="06"
          tag="Contact"
          title="Let’s build"
          accent="something reliable."
          lead="Have a role, project or question in mind? Send a message and I'll get back to you."
        />

        <div className="contact-layout">
          <div className="contact-left">
            <Reveal className="contact-lines">
              <div className="contact-line">
                <a href={`mailto:${portfolioData.email}`} className="contact-line-main">
                  <span className="contact-line-icon" aria-hidden="true">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="contact-line-text">
                    <span className="contact-line-label">Email</span>
                    <span className="contact-line-value">{portfolioData.email}</span>
                  </span>
                  <span className="contact-line-arrow" aria-hidden="true">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
                <button
                  type="button"
                  className={cn("contact-copy", copied === "email" && "is-done")}
                  aria-label={copied === "email" ? "Email address copied" : "Copy email address"}
                  onClick={() => copy("email", portfolioData.email)}
                >
                  {copied === "email" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="contact-line">
                <a
                  href={`tel:${portfolioData.phone.replace(/\s+/g, "")}`}
                  className="contact-line-main"
                >
                  <span className="contact-line-icon" aria-hidden="true">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="contact-line-text">
                    <span className="contact-line-label">Phone</span>
                    <span className="contact-line-value">{portfolioData.phone}</span>
                  </span>
                  <span className="contact-line-arrow" aria-hidden="true">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
                <button
                  type="button"
                  className={cn("contact-copy", copied === "phone" && "is-done")}
                  aria-label={copied === "phone" ? "Phone number copied" : "Copy phone number"}
                  onClick={() => copy("phone", portfolioData.phone)}
                >
                  {copied === "phone" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied === "phone" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="contact-line">
                <div className="contact-line-main">
                  <span className="contact-line-icon" aria-hidden="true">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="contact-line-text">
                    <span className="contact-line-label">Location</span>
                    <span className="contact-line-value">{portfolioData.location}</span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <span className="contact-reply">
                <span className="contact-reply-dot" aria-hidden="true" />
                Open to Agentic AI &amp; software quality roles
              </span>

              <div className="contact-socials">
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Visit GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={portfolioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Visit LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="contact-form-card">
              <div className="contact-form-head">
                <h3 className="contact-form-title">Send a message</h3>
                <span className="chip">Direct</span>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid has-cols">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={cn("field", errors.name && "is-invalid")}
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name ? (
                      <p id="name-error" className="field-error">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={cn("field", errors.email && "is-invalid")}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email ? (
                      <p id="email-error" className="field-error">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div className="span-2">
                    <label htmlFor="contact-message" className="field-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      rows={5}
                      className={cn("field", errors.message && "is-invalid")}
                      placeholder="Tell me about your project..."
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message ? (
                      <p id="message-error" className="field-error">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="span-2">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-primary w-full"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {status === "success" ? (
                  <div className="form-status is-ok" role="status">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Message sent successfully! I&rsquo;ll get back to you soon.</span>
                  </div>
                ) : null}

                {status === "error" && apiError ? (
                  <div className="form-status is-err" role="alert">
                    <span>{apiError}</span>
                  </div>
                ) : null}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
