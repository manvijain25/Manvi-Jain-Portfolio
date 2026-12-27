import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/documentExport';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  standalone?: boolean;
}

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

export function ContactSection({ standalone = false }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const { contact } = PORTFOLIO_DATA;

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const area = document.createElement('textarea');
      area.value = contact.email;
      area.setAttribute('readonly', '');
      area.style.position = 'absolute';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a short note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmittedNotice(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (contact.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setSubmittedNotice('Message sent directly to Manvi Jain. Thank you for reaching out!');
        setForm({ name: '', email: '', message: '' });
      } catch {
        setSubmittedNotice(
          `Could not send right now — please email ${contact.email} directly.`
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;

    setSubmittedNotice(
      `Opening your email app with a draft addressed to ${contact.email}. Add a Formspree/Web3Forms endpoint in portfolioData.ts anytime to enable in-page sending.`
    );
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="section-contact"
      className={`relative overflow-x-clip bg-[var(--theme-bg)] ${
        standalone
          ? 'min-h-screen pb-24 pt-24 md:pt-28'
          : 'border-t border-[var(--theme-border)] pb-28 pt-24 md:pb-36 md:pt-36'
      }`}
    >
      {/* Subtle warm ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_15%_85%,rgba(223, 185, 117,0.09),transparent_68%),radial-gradient(ellipse_50%_40%_at_90%_20%,rgba(255, 59, 47,0.08),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Oversized Headline */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 border-b border-[var(--theme-border)] pb-10 md:mb-20"
        >
          <p className="font-mono text-[11px] tracking-[0.22em] text-[var(--theme-accent-alt)]">
            06. CONTACT
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,6.5vw,5.8rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[var(--theme-ink)]">
            Have an idea?{' '}
            <span className="font-serif font-light italic text-[var(--theme-accent)]">
              Let&apos;s make it happen.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Rail — Direct Email, Copy Action & Social Placeholders */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div className="space-y-8">
              {/* Email Primary Block */}
              <div>
                <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--theme-muted)]">
                  DIRECT EMAIL
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${contact.email}`}
                    className="group inline-flex items-center gap-3 break-all font-display text-xl font-semibold text-[var(--theme-ink)] transition-colors hover:text-[var(--theme-accent)] sm:text-2xl md:text-3xl"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    onClick={handleCopyEmail}
                    cursorLabel="Copy"
                    className="inline-flex h-11 items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-5 text-xs font-medium text-[var(--theme-ink)] transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
                        <span className="text-[var(--theme-accent)]">Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email Address</span>
                      </>
                    )}
                  </MagneticButton>

                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex h-11 items-center gap-2 bg-[var(--theme-accent)] px-5 text-xs font-semibold text-[var(--theme-accent-ink)] transition-colors hover:bg-[var(--theme-accent-hover)]"
                  >
                    <span>Open Mail App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Phone & Social Rows (honest placeholders, zero invented data) */}
              <div className="divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <span className="inline-flex items-center gap-2.5 text-sm text-[var(--theme-muted)]">
                    <Phone className="h-4 w-4 text-[var(--theme-muted)]" aria-hidden="true" />
                    <span>Phone</span>
                  </span>
                  {contact.phoneHref ? (
                    <a
                      href={contact.phoneHref}
                      className="font-mono text-sm text-[var(--theme-ink)] transition-colors hover:text-[var(--theme-accent)]"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[var(--theme-muted)]">
                      {contact.phone}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <span className="inline-flex items-center gap-2.5 text-sm text-[var(--theme-muted)]">
                    <Github className="h-4 w-4 text-[var(--theme-muted)]" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  {contact.githubHref ? (
                    <a
                      href={contact.githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm text-[var(--theme-ink)] transition-colors hover:text-[var(--theme-accent)]"
                    >
                      <span>{contact.github}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[var(--theme-muted)]">
                      {contact.github}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <span className="inline-flex items-center gap-2.5 text-sm text-[var(--theme-muted)]">
                    <Linkedin className="h-4 w-4 text-[var(--theme-muted)]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  {contact.linkedinHref ? (
                    <a
                      href={contact.linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm text-[var(--theme-ink)] transition-colors hover:text-[var(--theme-accent)]"
                    >
                      <span>{contact.linkedin}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[var(--theme-muted)]">
                      {contact.linkedin}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex h-11 items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 text-xs font-medium text-[var(--theme-ink)] transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] whitespace-nowrap shrink-0"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume (PDF)</span>
              </button>
              <p className="text-xs leading-relaxed text-[var(--theme-muted)]">
                Based in {PORTFOLIO_DATA.personal.location} · Always happy to connect on
                AI, research, branding, or creative collaborations.
              </p>
            </div>
          </div>

          {/* Right Rail — Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6 border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 md:p-10 lg:col-span-6"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--theme-ink)]">
                Send a message
              </h3>
              <p className="mt-1.5 text-sm text-[var(--theme-muted)]">
                Drafts a pre-filled email directly to Manvi Jain.
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] tracking-[0.16em] text-[var(--theme-muted)]"
              >
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your name"
                className="h-12 w-full border border-[var(--theme-border)] bg-[var(--theme-bg)] px-4 text-sm text-[var(--theme-ink)] placeholder:text-[var(--theme-muted)]/65 transition-colors focus:border-[var(--theme-accent)] focus:outline-none"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && (
                <p role="alert" className="text-xs text-[var(--theme-accent-alt)]">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] tracking-[0.16em] text-[var(--theme-muted)]"
              >
                EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                className="h-12 w-full border border-[var(--theme-border)] bg-[var(--theme-bg)] px-4 text-sm text-[var(--theme-ink)] placeholder:text-[var(--theme-muted)]/65 transition-colors focus:border-[var(--theme-accent)] focus:outline-none"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && (
                <p role="alert" className="text-xs text-[var(--theme-accent-alt)]">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] tracking-[0.16em] text-[var(--theme-muted)]"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                placeholder="Tell me about the idea, project, or opportunity..."
                className="w-full resize-none border border-[var(--theme-border)] bg-[var(--theme-bg)] p-4 text-sm text-[var(--theme-ink)] placeholder:text-[var(--theme-muted)]/65 transition-colors focus:border-[var(--theme-accent)] focus:outline-none"
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <p role="alert" className="text-xs text-[var(--theme-accent-alt)]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <MagneticButton
                type="submit"
                disabled={submitting}
                cursorLabel="Send"
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[var(--theme-accent)] px-6 text-sm font-semibold text-[var(--theme-accent-ink)] transition-colors hover:bg-[var(--theme-accent-hover)] disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? 'Sending...'
                    : contact.formEndpoint
                      ? 'Send Message'
                      : 'Compose Email'}
                </span>
                <Send className="h-4 w-4" />
              </MagneticButton>

              {submittedNotice && (
                <p
                  role="status"
                  className="border border-[var(--theme-accent)]/30 bg-[var(--theme-accent)]/[0.06] px-4 py-3 text-xs leading-relaxed text-[var(--theme-accent)]"
                >
                  {submittedNotice}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Clean Minimal Editorial Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[var(--theme-border)] pt-8 text-xs text-[var(--theme-muted)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold tracking-[0.14em] text-[var(--theme-ink)]">
              MANVI JAIN
            </span>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO_DATA.personal.location}</span>
          </div>
          <span>© 2026 Manvi Jain. All rights reserved.</span>
        </footer>
      </div>
    </section>
  );
}
