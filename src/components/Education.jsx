import { motion } from 'framer-motion';
import { Award, Calendar, Eye, GraduationCap, MapPin } from 'lucide-react';
import { certifications, educationEntries } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Education({ onInspectCertificate }) {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education &"
          highlight="Certifications"
          description="Computer Science & Engineering undergraduate training paired with verified coursework and technical certifications."
        />

        {/* Academic Background */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-14">
          {educationEntries.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="rounded-2xl p-6 glass-panel hover:border-electric-500/40 transition-colors flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric-500/10 text-electric-600 dark:text-electric-400">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="rounded-full px-3 py-1 text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  {edu.grade}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {edu.institution}
              </h3>
              <p className="mt-1 text-sm font-medium text-electric-600 dark:text-electric-400">
                {edu.degree}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {edu.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {edu.location}
                </span>
              </div>

              <ul className="mt-4 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2 text-xs text-slate-600 dark:text-slate-400 mt-auto">
                {edu.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Certifications Gallery */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Verified Credentials &amp; Certificates
          </h3>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {certifications.length} verified records
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group rounded-2xl overflow-hidden glass-panel hover:border-electric-500/40 transition-all duration-300 flex flex-col"
            >
              {cert.image ? (
                <button
                  type="button"
                  onClick={() => onInspectCertificate(cert)}
                  className="relative h-44 w-full overflow-hidden bg-slate-950/60 border-b border-slate-200/70 dark:border-slate-800 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium bg-obsidian-900/90 text-white border border-slate-700">
                    <Eye className="w-3.5 h-3.5 text-electric-400" aria-hidden="true" />
                    Preview
                  </span>
                </button>
              ) : (
                <div className="h-44 w-full bg-gradient-to-br from-obsidian-850 to-obsidian-950 border-b border-slate-800 p-5 flex flex-col justify-between">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-electric-500/15 text-electric-300 border border-electric-500/25">
                    {cert.category}
                  </span>
                  <div>
                    <Award className="w-7 h-7 text-electric-400 mb-2" aria-hidden="true" />
                    <p className="text-xs font-mono text-slate-400">
                      Listed on official CV &amp; GitHub README
                    </p>
                  </div>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2 text-[11px] font-mono text-electric-600 dark:text-electric-400 mb-1.5">
                  <span>{cert.issuer}</span>
                  <span className="shrink-0 whitespace-nowrap text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </span>
                </div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {cert.title}
                </h4>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-auto">
                  {cert.details}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
