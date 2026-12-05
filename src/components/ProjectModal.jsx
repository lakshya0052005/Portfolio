import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { ProjectPreview } from './ProjectPreview';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl glass-panel p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full glass-subtle text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-electric-600 dark:text-electric-400 mb-2">
                <span>{project.category}</span>
                <span className="text-slate-400">·</span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {project.period}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
              >
                {project.title}
              </h3>
            </div>

            <div className="mt-5">
              <ProjectPreview kind={project.previewKind} />
            </div>

            <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.summary}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Key Implementation Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-electric-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg px-3 py-1 text-xs font-mono font-medium bg-electric-500/10 text-electric-700 dark:text-electric-300 border border-electric-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold bg-electric-600 hover:bg-electric-500 text-white transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold glass-subtle text-slate-900 dark:text-white hover:border-electric-500/50 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
