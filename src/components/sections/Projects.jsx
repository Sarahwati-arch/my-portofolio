import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';
import { projects, projectCategories } from '@/data/projects';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading label="Projects" title="Featured Work" />

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {projectCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'text-white'
                  : 'text-white/50 hover:text-white/70 glass'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-accent/20 border border-accent/30 rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Bento grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Projects count */}
        <div className="text-center mt-12">
          <p className="text-sm text-white/30 font-mono">
            Showing {filtered.length} of {projects.length} projects &middot; 25+ total built
          </p>
        </div>
      </div>
    </section>
  );
}
