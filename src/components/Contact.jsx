import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const payload = new FormData();
      payload.append('name', form.name.trim());
      payload.append('email', form.email.trim());
      payload.append('_subject', form.subject.trim());
      payload.append('subject', form.subject.trim());
      payload.append('message', form.message.trim());

      const response = await fetch(personalInfo.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload
      });

      const data = await response.json().catch(() => null);
      const ok = response.ok && (data?.success === 'true' || data?.success === true || !data?.error);

      if (!ok) {
        throw new Error(data?.message || 'Unable to deliver via form service.');
      }

      setForm(initialForm);
      setSubmitState({
        status: 'success',
        message: 'Your message was sent successfully. Thank you for reaching out!'
      });
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error?.message ||
          'Form delivery could not reach the mail service right now. Please send directly via email below.'
      });
    }
  };

  const mailtoFallback = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Lakshya,\n\n${form.message || ''}\n\nBest regards,\n${form.name || ''}`
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Have a project or"
          highlight="opportunity in mind?"
          description="Let's connect and build something meaningful."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="rounded-2xl p-6 sm:p-7 glass-panel shadow-card flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Direct Contact Channels
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Feel free to reach out for software engineering opportunities, collaborations, or technical conversations.
                </p>

                <div className="mt-6 space-y-3">
                  {/* Email */}
                  <div className="rounded-xl p-3.5 sm:p-4 bg-slate-100/80 dark:bg-obsidian-900/75 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2.5">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
                    >
                      <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-electric-500/10 text-electric-600 dark:text-electric-400">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Email
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white group-hover:text-electric-500 transition-colors break-all">
                          {personalInfo.email}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email address"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg glass-subtle text-slate-600 dark:text-slate-300 hover:text-electric-500 transition-colors"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <a
                    href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                    className="rounded-xl p-4 bg-slate-100/80 dark:bg-obsidian-900/75 border border-slate-200/70 dark:border-slate-800 flex items-center gap-3 hover:border-electric-500/40 transition-colors"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-electric-500/10 text-electric-600 dark:text-electric-400">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {personalInfo.phone}
                      </p>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="rounded-xl p-4 bg-slate-100/80 dark:bg-obsidian-900/75 border border-slate-200/70 dark:border-slate-800 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-electric-500/10 text-electric-600 dark:text-electric-400">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Location
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {personalInfo.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold glass-subtle text-slate-800 dark:text-slate-200 hover:border-electric-500/50 hover:text-electric-600 dark:hover:text-electric-400 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold glass-subtle text-slate-800 dark:text-slate-200 hover:border-electric-500/50 hover:text-electric-600 dark:hover:text-electric-400 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl p-6 sm:p-8 glass-panel shadow-card space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-slate-100/90 dark:bg-obsidian-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 focus:ring-2 focus:ring-electric-500/20 transition-all"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-slate-100/90 dark:bg-obsidian-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 focus:ring-2 focus:ring-electric-500/20 transition-all"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  autoComplete="off"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Role opportunity, collaboration, or project inquiry"
                  className="w-full rounded-xl px-4 py-3 text-sm bg-slate-100/90 dark:bg-obsidian-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 focus:ring-2 focus:ring-electric-500/20 transition-all"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project scope, or how I can help..."
                  className="w-full rounded-xl px-4 py-3 text-sm bg-slate-100/90 dark:bg-obsidian-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 focus:ring-2 focus:ring-electric-500/20 transition-all resize-y"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                ) : null}
              </div>

              {submitState.status === 'success' ? (
                <div
                  role="status"
                  className="rounded-xl p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.status === 'error' ? (
                <div
                  role="alert"
                  className="rounded-xl p-3.5 bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm space-y-2"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitState.message}</span>
                  </div>
                  <a
                    href={mailtoFallback}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold underline hover:no-underline"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    Open pre-filled message in your email client
                  </a>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-electric-600 hover:bg-electric-500 disabled:opacity-60 disabled:cursor-not-allowed text-white shadow-glow-sm transition-all duration-200"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Delivered directly to {personalInfo.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
