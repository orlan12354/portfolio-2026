import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';

const CONTACT_EMAIL = 'orlanalbarracin0317@gmail.com';
const GITHUB_URL = 'https://github.com/orlan12354';
const FACEBOOK_URL = 'https://www.facebook.com/Petergwapo.132/';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

interface DevtechContactAPI {
  init: () => boolean;
  validate: (values: ContactFormValues) => {
    isValid: boolean;
    errors: ContactFormErrors;
    sanitized: ContactFormValues;
  };
  sendEmail: (
    values: ContactFormValues,
  ) => Promise<{ ok: boolean; status: number; text: string }>;
}

declare global {
  interface Window {
    DevtechContact?: DevtechContactAPI;
  }
}

function ensureContactModule(): Promise<DevtechContactAPI> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Contact service is unavailable.'));
  }

  if (window.DevtechContact) {
    return Promise.resolve(window.DevtechContact);
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="/js/contact.js"]',
    );

    const resolveIfReady = () => {
      if (window.DevtechContact) {
        resolve(window.DevtechContact);
      } else {
        reject(new Error('Contact delivery module could not be initialized.'));
      }
    };

    if (existing) {
      existing.addEventListener('load', resolveIfReady, { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('Failed to load contact delivery module.')),
        { once: true },
      );
      window.setTimeout(() => {
        if (window.DevtechContact) {
          resolve(window.DevtechContact);
        }
      }, 150);
      return;
    }

    const script = document.createElement('script');
    script.src = '/js/contact.js';
    script.async = true;
    script.onload = resolveIfReady;
    script.onerror = () =>
      reject(new Error('Failed to load contact delivery module.'));
    document.body.appendChild(script);
  });
}

export function ContactSection() {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (values: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      nextErrors.subject = 'Please add a brief subject.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please write a message before sending.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setErrorFeedback(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') {
      return;
    }

    const validationErrors = window.DevtechContact
      ? window.DevtechContact.validate(formValues).errors
      : validate(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setErrorFeedback(null);
    setStatus('sending');

    try {
      const contactApi = await ensureContactModule();
      await contactApi.sendEmail(formValues);
      setStatus('success');
      setFormValues({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus('error');
      setErrorFeedback(
        error instanceof Error && error.message
          ? error.message
          : 'Unable to send your message right now. Please try again.',
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative min-h-[calc(100vh-88px)] w-full border-t border-[#DFD8C8] bg-[#F7F4ED] text-[#1F1E1B]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column — Contact Information */}
          <div className="lg:col-span-5">
            <p className="font-editorial-mono text-[12px] font-bold uppercase tracking-[0.16em] text-[#1B4332]">
              09 / CONTACT
            </p>

            <h1 className="mt-4 font-editorial text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#1F1E1B] sm:text-[46px] lg:text-[50px] [text-wrap:balance]">
              Let&apos;s Build Something Together.
            </h1>

            <p className="mt-5 max-w-[44ch] font-sans text-[15.5px] font-normal leading-[1.72] text-[#4A463E] sm:text-[16px]">
              I am available for internship opportunities, technical
              collaborations, software development discussions, and upcoming
              project inquiries. Feel free to reach out directly or send a note
              using the form.
            </p>

            {/* Prominent Email Me Directly CTA */}
            <div className="mt-8">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group inline-flex min-h-[48px] items-center gap-3 border border-[#1B4332] bg-[#1B4332] px-6 py-3.5 font-sans text-[13.5px] font-semibold tracking-[0.04em] text-[#FAF8F3] whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#245942] hover:bg-[#245942] hover:shadow-[0_12px_28px_rgba(27,67,50,0.22)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4ED]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Email Me Directly</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Direct Contact Email Block */}
            <div className="mt-9 border-t border-[#DDD5C4] pt-6">
              <p className="font-editorial-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B6559]">
                DIRECT EMAIL
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-sans text-[15.5px] font-medium text-[#1F1E1B] underline decoration-[#C9C0AC] underline-offset-4 transition-colors duration-150 hover:text-[#1B4332] hover:decoration-[#1B4332] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
                >
                  {CONTACT_EMAIL}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copiedEmail
                      ? 'Email address copied'
                      : 'Copy email address'
                  }
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#D4CCB8] bg-[#FAF8F3] px-3 py-1.5 font-editorial-mono text-[11px] uppercase tracking-[0.08em] text-[#3E3A33] transition-all duration-150 hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-7 border-t border-[#DDD5C4] pt-6">
              <p className="font-editorial-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B6559]">
                SOCIAL LINKS
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[46px] items-center justify-between border border-[#D4CCB8] bg-[#FAF8F3] px-4 py-3 font-sans text-[14px] font-medium text-[#1F1E1B] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F3] hover:shadow-[0_10px_22px_rgba(27,67,50,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4ED]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[46px] items-center justify-between border border-[#D4CCB8] bg-[#FAF8F3] px-4 py-3 font-sans text-[14px] font-medium text-[#1F1E1B] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F3] hover:shadow-[0_10px_22px_rgba(27,67,50,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4ED]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    >
                      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
                    </svg>
                    <span>Facebook</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#D8D0BE] bg-[#FAF8F3] p-6 shadow-[0_20px_50px_rgba(31,30,27,0.06)] sm:p-8 lg:p-10">
              <div className="border-b border-[#E5DEC9] pb-5">
                <p className="font-editorial-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B4332]">
                  DIRECT MESSAGE FORM
                </p>
                <h2 className="mt-2 font-editorial text-[25px] font-semibold leading-[1.2] text-[#1F1E1B] sm:text-[28px]">
                  Send an Inquiry
                </h2>
              </div>

              <form
                id="contact-form"
                data-react-managed="true"
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-editorial-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#3E3A33]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formValues.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Orlan Albarracin"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      className={`mt-2 block h-11 w-full border bg-[#F7F4ED]/70 px-3.5 font-sans text-[14.5px] text-[#1F1E1B] placeholder:text-[#8E877B] transition-all duration-150 focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-[#9B2226] focus:border-[#9B2226] focus:ring-[#9B2226]/15'
                          : 'border-[#D4CCB8] focus:border-[#1B4332] focus:ring-[#1B4332]/15'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#9B2226]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-editorial-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#3E3A33]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formValues.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className={`mt-2 block h-11 w-full border bg-[#F7F4ED]/70 px-3.5 font-sans text-[14.5px] text-[#1F1E1B] placeholder:text-[#8E877B] transition-all duration-150 focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-[#9B2226] focus:border-[#9B2226] focus:ring-[#9B2226]/15'
                          : 'border-[#D4CCB8] focus:border-[#1B4332] focus:ring-[#1B4332]/15'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#9B2226]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-editorial-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#3E3A33]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formValues.subject}
                    onChange={(e) =>
                      handleFieldChange('subject', e.target.value)
                    }
                    placeholder="Internship Inquiry / Project Collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className={`mt-2 block h-11 w-full border bg-[#F7F4ED]/70 px-3.5 font-sans text-[14.5px] text-[#1F1E1B] placeholder:text-[#8E877B] transition-all duration-150 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.subject
                        ? 'border-[#9B2226] focus:border-[#9B2226] focus:ring-[#9B2226]/15'
                        : 'border-[#D4CCB8] focus:border-[#1B4332] focus:ring-[#1B4332]/15'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#9B2226]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-editorial-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#3E3A33]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formValues.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    placeholder="Tell me about the opportunity, project scope, or discussion topic..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`mt-2 block min-h-[140px] w-full resize-y border bg-[#F7F4ED]/70 px-3.5 py-3 font-sans text-[14.5px] leading-[1.6] text-[#1F1E1B] placeholder:text-[#8E877B] transition-all duration-150 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-[#9B2226] focus:border-[#9B2226] focus:ring-[#9B2226]/15'
                        : 'border-[#D4CCB8] focus:border-[#1B4332] focus:ring-[#1B4332]/15'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#9B2226]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {status === 'sending' && (
                  <div
                    id="contact-status-banner"
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 border border-[#1B4332]/30 bg-[#E8EFEA] px-4 py-3 font-sans text-[13.5px] leading-[1.5] text-[#1B4332]"
                  >
                    <Loader2
                      className="mt-0.5 h-4 w-4 shrink-0 animate-spin"
                      aria-hidden="true"
                    />
                    <span>
                      Sending your message directly to{' '}
                      <span className="font-semibold">{CONTACT_EMAIL}</span>...
                    </span>
                  </div>
                )}

                {status === 'success' && (
                  <div
                    id="contact-status-banner"
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 border border-[#1B4332]/30 bg-[#E8EFEA] px-4 py-3 font-sans text-[13.5px] leading-[1.5] text-[#1B4332]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Message sent successfully! Your inquiry has been delivered
                      to{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-semibold underline underline-offset-2"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      . Thank you for reaching out.
                    </span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    id="contact-status-banner"
                    role="alert"
                    className="flex items-start gap-2.5 border border-[#9B2226]/30 bg-[#FDF2F2] px-4 py-3 font-sans text-[13.5px] leading-[1.5] text-[#9B2226]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {errorFeedback ||
                        'Unable to deliver your message right now.'}{' '}
                      Please try again or reach out directly at{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-semibold underline underline-offset-2"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 border border-[#1B4332] bg-[#1B4332] px-7 py-3.5 font-sans text-[13.5px] font-semibold tracking-[0.06em] uppercase text-[#FAF8F3] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#245942] hover:bg-[#245942] hover:shadow-[0_12px_26px_rgba(27,67,50,0.2)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] sm:w-auto"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
