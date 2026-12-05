import { motion } from 'framer-motion';
import { BookOpen, Compass, Globe, GraduationCap, MapPin, Music, Sparkles, Terminal } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const factIcons = [MapPin, GraduationCap, Terminal];
const interestIcons = [Globe, BookOpen, Music];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Mindset &"
          highlight="Background"
          description="Blending strong computer science fundamentals with practical full-stack architecture to deliver clean, user-focused software."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Narrative Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="rounded-2xl p-6 sm:p-8 glass-panel shadow-card">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-600 dark:text-electric-400">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  My Journey
                </h3>
              </div>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {aboutData.journey.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-6 sm:p-8 glass-panel">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigoGlow-500/10 text-indigoGlow-500 dark:text-indigoGlow-400">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  My Approach
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {aboutData.approach}
              </p>
            </div>
          </motion.div>

          {/* Right: Quick Facts & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Quick Facts */}
            <div className="rounded-2xl p-6 sm:p-7 glass-panel">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-5">
                Quick Facts
              </h3>
              <div className="space-y-4">
                {aboutData.quickFacts.map((fact, idx) => {
                  const Icon = factIcons[idx] || Terminal;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3.5 rounded-xl p-3.5 bg-slate-100/80 dark:bg-obsidian-900/70 border border-slate-200/70 dark:border-slate-800/70"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-electric-500/10 text-electric-600 dark:text-electric-400">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {fact.label}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                          {fact.value}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {fact.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* When I'm Not Coding */}
            <div className="rounded-2xl p-6 sm:p-7 glass-panel flex-1">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-4">
                When I&apos;m Not Coding
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {aboutData.interests.map((interest, idx) => {
                  const Icon = interestIcons[idx] || Globe;
                  return (
                    <div
                      key={interest.label}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 bg-slate-100/70 dark:bg-obsidian-900/60 border border-slate-200/70 dark:border-slate-800/70"
                    >
                      <Icon className="w-4 h-4 text-electric-500 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {interest.label}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {interest.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Core Strengths Row */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {aboutData.highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="rounded-2xl p-5 glass-panel hover:border-electric-500/40 transition-colors"
            >
              <p className="text-xs font-mono uppercase tracking-wider text-electric-600 dark:text-electric-400">
                {item.subtitle}
              </p>
              <h4 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h4>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
