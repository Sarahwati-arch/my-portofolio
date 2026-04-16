import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function ProjectCard({ project, index = 0 }) {
  const sizeClasses = {
    large: 'md:col-span-2 md:row-span-2',
    medium: 'md:col-span-2 md:row-span-1',
    small: 'md:col-span-1 md:row-span-1',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group relative glass rounded-2xl overflow-hidden ${
        sizeClasses[project.size] || sizeClasses.small
      }`}
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Content */}
      <div className="relative p-6 md:p-8 h-full flex flex-col justify-between min-h-[280px]">
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-accent-light border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3 group-hover:gradient-text transition-all duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-white/50 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/5">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
            >
              <FaGithub size={16} />
              <span>Code</span>
            </a>
          )}
          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/50 hover:text-accent transition-colors"
            >
              <FaExternalLinkAlt size={14} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>

      {/* Hover border glow */}
      <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-accent/30 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
}
