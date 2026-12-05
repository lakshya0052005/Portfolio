import { motion } from 'framer-motion';
import { Award, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const achievementCards = [
  {
    icon: Medal,
    badge: 'Silver Medal · Elite',
    title: 'NPTEL Social Networks Certification',
    org: 'IIT Madras · SWAYAM',
    date: 'Nov 2025',
    summary:
      'Achieved 75% consolidated score (24.38/25 online assignments, 50.5/75 proctored exam) among 1,754 certified candidates.'
  },
  {
    icon: ShieldCheck,
    badge: 'Global Top 10%',
    title: 'TryHackMe Security Ranking',
    org: 'TryHackMe',
    date: 'Sep 2024',
    summary:
      'Ranked in the Top 10% globally through practical labs in vulnerability assessment, defensive hardening, and web security.'
  },
  {
    icon: Trophy,
    badge: '100+ Problems',
    title: 'Data Structures & Algorithms Practice',
    org: 'LeetCode & GeeksforGeeks',
    date: 'Since Jul 2024',
    summary:
      'Solved 100+ algorithmic problems spanning graphs, trees, dynamic programming, and core problem-solving patterns.'
  },
  {
    icon: Award,
    badge: 'Conference Participant',
    title: 'CyberSec Symposium 2.0',
    org: 'iGen Community & LPU CSE (with Quick Heal & CompTIA)',
    date: 'Apr 2024',
    summary:
      "Participated in North India's flagship cybersecurity conference focused on real-world threat assessment and security practices."
  }
];

export function Achievements() {
  return (
    <section id="achievements" className="py-14 sm:py-20">
      <div className="section-container">
        <SectionHeader
          eyebrow="Recognitions"
          title="Verified"
          highlight="Achievements"
          description="Academic distinction, competitive problem-solving consistency, and recognized cybersecurity fundamentals."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {achievementCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl p-5 glass-panel hover:border-electric-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric-500/10 text-electric-600 dark:text-electric-400">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full px-2.5 py-0.5 text-[10px] font-mono font-medium bg-indigoGlow-500/10 text-indigoGlow-600 dark:text-indigoGlow-300 border border-indigoGlow-500/20">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-electric-600 dark:text-electric-400">
                  {item.org} · {item.date}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-auto">
                  {item.summary}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
