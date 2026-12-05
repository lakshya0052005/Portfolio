import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookMarked,
  Code,
  ExternalLink,
  GitBranch,
  Github,
  MapPin,
  Shield,
  Star,
  Terminal
} from 'lucide-react';
import { useGitHubData } from '../hooks/useGitHubData';
import { githubSnapshot, personalInfo } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const langColors = {
  JavaScript: 'bg-amber-400',
  Python: 'bg-blue-500',
  HTML: 'bg-orange-500',
  PHP: 'bg-indigo-400',
  CSS: 'bg-sky-400',
  Java: 'bg-red-500'
};

export function GitHubSection() {
  const { profile, repos, status } = useGitHubData('lakshya0052005');
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  const languages = useMemo(() => {
    const counts = {};
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        percent: total > 0 ? Math.round((count / total) * 100) : 0
      }));
  }, [repos]);

  const filterTabs = useMemo(
    () => ['All', ...languages.map((l) => l.name)],
    [languages]
  );

  const visibleRepos = useMemo(() => {
    const filtered =
      selectedLanguage === 'All'
        ? repos
        : repos.filter((repo) => repo.language === selectedLanguage);
    return filtered.slice(0, 6);
  }, [repos, selectedLanguage]);

  return (
    <section id="github" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          eyebrow="Open Source & Coding Profiles"
          title="GitHub Activity &"
          highlight="Repositories"
          description="Live public repository telemetry paired with verified engineering profiles across algorithmic problem-solving and security."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Profile Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 rounded-2xl p-6 sm:p-7 glass-panel shadow-card flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.name} GitHub avatar`}
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-2xl object-cover border border-slate-300 dark:border-slate-700 bg-obsidian-800"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono text-electric-600 dark:text-electric-400 mt-0.5">
                      @{profile.login}
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-mono bg-slate-100 dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      status === 'live' ? 'bg-emerald-500' : 'bg-electric-500'
                    }`}
                  />
                  {status === 'live' ? 'Live GitHub API' : 'Verified Snapshot'}
                </span>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {profile.bio}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-electric-500" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>

              {/* Verified Stats */}
              <div className="mt-6 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl p-3 bg-slate-100/80 dark:bg-obsidian-900/80 border border-slate-200/70 dark:border-slate-800 text-center">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {profile.publicRepos}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Public Repos
                  </p>
                </div>
                <div className="rounded-xl p-3 bg-slate-100/80 dark:bg-obsidian-900/80 border border-slate-200/70 dark:border-slate-800 text-center">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {githubSnapshot.profile.contributionsLastYear}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Yearly Contribs
                  </p>
                </div>
                <div className="rounded-xl p-3 bg-slate-100/80 dark:bg-obsidian-900/80 border border-slate-200/70 dark:border-slate-800 text-center">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {languages.length}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Languages
                  </p>
                </div>
              </div>

              {/* Language Breakdown */}
              {languages.length > 0 ? (
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                    <span>Repository Language Distribution</span>
                    <span>Primary Stacks</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-obsidian-900 flex">
                    {languages.map((lang) => (
                      <div
                        key={lang.name}
                        style={{ width: `${lang.percent}%` }}
                        className={`${langColors[lang.name] || 'bg-slate-500'} h-full`}
                        title={`${lang.name}: ${lang.count} repositories`}
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {languages.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            langColors[lang.name] || 'bg-slate-500'
                          }`}
                        />
                        {lang.name} ({lang.count})
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl p-3 bg-slate-100/80 dark:bg-obsidian-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center gap-2.5">
                  <Code className="w-4 h-4 text-electric-500 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      LeetCode &amp; GFG
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      100+ DSA Problems
                    </p>
                  </div>
                </div>
                <div className="rounded-xl p-3 bg-slate-100/80 dark:bg-obsidian-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-indigoGlow-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      TryHackMe
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      Top 10% Global
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 transition-opacity"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Explore Full GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Repositories List */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Terminal className="w-4 h-4 text-electric-500" aria-hidden="true" />
                <span>Public Repositories</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedLanguage(tab)}
                    className={`rounded-full px-3 py-1 text-xs font-mono transition-colors ${
                      selectedLanguage === tab
                        ? 'bg-electric-600 text-white'
                        : 'glass-subtle text-slate-600 dark:text-slate-300 hover:border-electric-500/40'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {visibleRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl p-5 glass-panel hover:border-electric-500/50 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-start gap-2 min-w-0 font-mono text-[13px] sm:text-sm font-semibold text-slate-900 dark:text-white group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors break-words">
                        <BookMarked
                          className="w-4 h-4 text-electric-500 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="min-w-0">{repo.name}</span>
                      </span>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-electric-500 shrink-0 mt-1 transition-colors"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {repo.description || 'Public source repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          langColors[repo.language] || 'bg-slate-400'
                        }`}
                      />
                      {repo.language || 'Repository'}
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3 h-3" aria-hidden="true" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitBranch className="w-3 h-3" aria-hidden="true" />
                        {repo.forks || 0}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
