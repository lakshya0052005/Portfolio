import { motion } from 'framer-motion';
import { Award, Calendar, Code2, Eye, Medal, Shield, Trophy } from 'lucide-react';
import { experienceHighlights } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  'nptel-social-networks': Medal,
  'cse-pathshala-training': Code2,
  'tryhackme-top-10': Shield,
  'dsa-problem-solver': Trophy
};

export function Experience({ onInspectCertificate }) {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          eyebrow="Track Record"
          title="Training &"
          highlight="Milestones"
          description="Verified technical trainings, academic honors, and hands-on engineering achievements backed by credentials."
        />

        <div className="relative pl-8 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-electric-500/70 before:via-indigoGlow-500/40 before:to-transparent">
          {experienceHighlights.map((item, index) => {
            const Icon = iconMap[item.id] || Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="relative rounded-2xl p-6 sm:p-7 glass-panel hover:border-electric-500/40 transition-colors"
              >
                {/* Timeline Dot */}
                <span
                  className="absolute -left-[31px] sm:-left-[39px] top-7 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-obsidian-900 border-2 border-electric-500 shadow-glow-sm"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-electric-500" />
                </span>

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-500/10 text-electric-600 dark:text-electric-400">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="rounded-full px-2.5 py-0.5 text-[11px] font-mono font-medium bg-electric-500/10 text-electric-600 dark:text-electric-400 border border-electric-500/20">
                          {item.type}
                        </span>
                        <span className="rounded-full px-2.5 py-0.5 text-[11px] font-mono font-medium bg-slate-100 dark:bg-obsidian-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:text-right shrink-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-electric-500" aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                {item.certificateImage || item.credentialCode ? (
                  <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    {item.credentialCode ? (
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {item.credentialCode}
                      </span>
                    ) : (
                      <span />
                    )}

                    {item.certificateImage ? (
                      <button
                        type="button"
                        onClick={() => onInspectCertificate(item)}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold glass-subtle text-electric-600 dark:text-electric-400 hover:border-electric-500/50 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect Certificate</span>
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
