import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Layout,
  Server,
  Users,
  Wrench
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const categoryIcons = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
  soft: Users
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          eyebrow="Technical Arsenal"
          title="Skills &"
          highlight="Technologies"
          description="Practical tools, programming languages, and full-stack frameworks applied across academic, personal, and collaborative builds."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-electric-600 text-white shadow-glow-sm'
                : 'glass-subtle text-slate-600 dark:text-slate-300 hover:border-electric-500/40'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-electric-600 text-white shadow-glow-sm'
                  : 'glass-subtle text-slate-600 dark:text-slate-300 hover:border-electric-500/40'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categorized Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group rounded-2xl p-6 glass-panel hover:border-electric-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-start gap-3.5 mb-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric-500/10 text-electric-600 dark:text-electric-400 group-hover:scale-105 group-hover:bg-electric-500/20 transition-all">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium bg-slate-100/90 dark:bg-obsidian-900/90 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-electric-500/50 transition-colors"
                    >
                      <span>{skill.name}</span>
                      <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                        · {skill.tag}
                      </span>
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
