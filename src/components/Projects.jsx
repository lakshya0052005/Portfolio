import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, Github, Layers } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { ProjectPreview } from './ProjectPreview';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          highlight="Projects"
          description="Full-stack web applications, role-based academic platforms, and AI-enabled systems engineered with clean data models and RESTful architectures."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group rounded-2xl p-5 sm:p-6 glass-panel shadow-card hover:border-electric-500/50 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Architectural Visual Preview */}
              <ProjectPreview kind={project.previewKind} />

              {/* Header Meta */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-electric-600 dark:text-electric-400 font-medium">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {project.period}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.summary}
              </p>

              {/* Key Features */}
              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 text-electric-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md px-2.5 py-1 text-[11px] font-mono font-medium bg-slate-100 dark:bg-obsidian-900 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 transition-opacity"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold glass-subtle text-slate-800 dark:text-slate-200 hover:text-electric-600 dark:hover:text-electric-400 hover:border-electric-500/50 transition-colors"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
