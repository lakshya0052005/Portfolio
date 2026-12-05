import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function useTypewriter(words, typingSpeed = 75, deletingSpeed = 42, pauseMs = 1500) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setText(words[0]);
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, text.length - 1)
        : currentWord.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(nextText), isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

export function Hero({ onOpenResume }) {
  const typedRole = useTypewriter(personalInfo.typingRoles);

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Availability Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium glass-subtle text-slate-700 dark:text-slate-300 mb-6">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{personalInfo.availabilityText}</span>
            </div>

            {/* Primary Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="text-gradient">{personalInfo.name}.</span>
            </h1>

            {/* Headline & Dynamic Role */}
            <p className="mt-4 text-sm sm:text-base font-medium text-slate-600 dark:text-slate-400 tracking-wide">
              {personalInfo.headline}
            </p>

            <div className="mt-3 flex items-center gap-2 font-mono text-base sm:text-lg text-electric-600 dark:text-electric-400 min-h-[2rem]">
              <span className="text-slate-400 dark:text-slate-600">&gt;</span>
              <span>{typedRole}</span>
              <span
                className="inline-block w-0.5 h-5 bg-electric-500 animate-pulse"
                aria-hidden="true"
              />
            </div>

            {/* Intro Summary */}
            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {personalInfo.heroSummary}
            </p>

            {/* Primary CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold bg-electric-600 hover:bg-electric-500 text-white shadow-glow-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold glass-panel text-slate-900 dark:text-white hover:border-electric-500/60 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
              >
                <Download className="w-4 h-4 text-electric-500" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-electric-600 dark:hover:text-electric-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Preview CV</span>
              </button>
            </div>

            {/* Social Links & Location */}
            <div className="mt-9 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 w-full flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium glass-subtle text-slate-700 dark:text-slate-300 hover:text-electric-600 dark:hover:text-electric-400 hover:border-electric-500/40 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium glass-subtle text-slate-700 dark:text-slate-300 hover:text-electric-600 dark:hover:text-electric-400 hover:border-electric-500/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send Email"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium glass-subtle text-slate-700 dark:text-slate-300 hover:text-electric-600 dark:hover:text-electric-400 hover:border-electric-500/40 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:ml-auto">
                <MapPin className="w-3.5 h-3.5 text-electric-500" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Profile Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Soft backlight behind portrait */}
              <div
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-electric-500/25 via-indigoGlow-500/15 to-transparent blur-2xl opacity-75"
                aria-hidden="true"
              />

              {/* Portrait Container */}
              <div className="relative rounded-[1.75rem] p-2.5 glass-panel shadow-card">
                <div className="relative overflow-hidden rounded-[1.25rem] aspect-[4/5] bg-slate-200 dark:bg-obsidian-800">
                  <img
                    src={personalInfo.profileImage}
                    alt="Portrait of Lakshya Giri, Software Engineer and Full-Stack Developer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian-950/95 via-obsidian-950/60 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-white">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-electric-400">
                        B.Tech CSE · LPU
                      </p>
                      <p className="text-sm font-semibold">Full-Stack &amp; Software Engineering</p>
                    </div>
                  </div>
                </div>

                {/* Compact Verified Credential Footer Strip */}
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 rounded-xl px-3 py-2 bg-slate-100/80 dark:bg-obsidian-900/80 border border-slate-200/70 dark:border-slate-800/80">
                    <Award className="w-4 h-4 text-electric-500 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-900 dark:text-slate-100 truncate">
                        NPTEL Silver Medal
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                        Social Networks · 75%
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl px-3 py-2 bg-slate-100/80 dark:bg-obsidian-900/80 border border-slate-200/70 dark:border-slate-800/80">
                    <ShieldCheck className="w-4 h-4 text-indigoGlow-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-900 dark:text-slate-100 truncate">
                        TryHackMe Top 10%
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                        100+ DSA Solved
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
