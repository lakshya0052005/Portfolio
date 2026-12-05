import { FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { navLinks } from './Navbar';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-obsidian-950/60 backdrop-blur-md">
      <div className="section-container pt-10 pb-20 sm:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Identity */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-obsidian-800 border border-slate-700/60 text-xs font-mono text-electric-400">
                LG
              </span>
              <span>{personalInfo.name}</span>
            </a>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
              {personalInfo.headline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-electric-600 dark:hover:text-electric-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social & CV */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg glass-subtle text-slate-600 dark:text-slate-300 hover:text-electric-500 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg glass-subtle text-slate-600 dark:text-slate-300 hover:text-electric-500 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg glass-subtle text-slate-600 dark:text-slate-300 hover:text-electric-500 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.resumePath}
              download={personalInfo.resumeFileName}
              aria-label="Download Resume"
              className="flex h-9 w-9 items-center justify-center rounded-lg glass-subtle text-slate-600 dark:text-slate-300 hover:text-electric-500 transition-colors"
            >
              <FileDown className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <p>
            &copy; {personalInfo.copyrightYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
