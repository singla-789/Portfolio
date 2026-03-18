// src/components/Projects/ProjectCard.jsx
import { motion } from 'framer-motion'
import { RiGithubFill, RiExternalLinkLine, RiCheckboxCircleLine } from 'react-icons/ri'
import { HiOutlineStatusOnline } from 'react-icons/hi'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const statusColors = {
  Completed: { bg: 'rgba(16,185,129,0.1)', text: '#34d399', border: 'rgba(16,185,129,0.2)' },
  Live: { bg: 'rgba(6,182,212,0.1)', text: '#22d3ee', border: 'rgba(6,182,212,0.2)' },
  'In Progress': { bg: 'rgba(245,158,11,0.1)', text: '#fbbf24', border: 'rgba(245,158,11,0.2)' },
}

const ProjectCard = ({ project, index, isHovered, onHover }) => {
  const sc = statusColors[project.status] || statusColors['Completed']

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      whileHover={{ y: -6 }}
      className="glass rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 group relative cursor-none"
    >
      {/* Top gradient glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${project.color}12 0%, transparent 60%)`,
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.color}70, transparent)`,
        }}
      />

      {/* Image placeholder */}
      <div
        className="relative h-52 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.color}20 0%, rgba(3,2,10,0.8) 100%)`,
        }}
      >
        {/* Abstract project visual */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Rings */}
            <div
              className="absolute w-32 h-32 rounded-full border opacity-20"
              style={{
                borderColor: project.color,
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
            <div
              className="absolute w-48 h-48 rounded-full border opacity-10"
              style={{
                borderColor: project.color,
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
            {/* Center */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-display font-black"
              style={{
                background: `${project.color}25`,
                border: `1px solid ${project.color}40`,
                boxShadow: `0 0 30px ${project.color}30`,
                color: project.color,
              }}
            >
              {project.title[0]}
            </div>
          </div>
        </div>

        {/* Year badge */}
        <div className="absolute top-4 left-4">
          <span className="font-mono text-xs text-white/30">{project.year}</span>
        </div>

        {/* Status badge */}
        <div className="absolute top-4 right-4">
          <span
            className="flex items-center gap-1.5 font-mono text-xs px-3 py-1 rounded-full"
            style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {project.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7 relative z-10">
        <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className="font-body text-sm text-white/40 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Highlights */}
        <div className="space-y-1.5 mb-6">
          {project.highlights.map((h, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-white/30">
              <RiCheckboxCircleLine size={12} style={{ color: project.color }} className="shrink-0" />
              <span className="font-body">{h}</span>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] px-2.5 py-1 rounded-full text-white/40 border border-white/8"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-body text-sm font-medium text-white/60 hover:text-white border border-white/8 hover:border-white/20 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <RiGithubFill size={16} />
            GitHub
          </motion.a>
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-body text-sm font-medium transition-all duration-300"
            style={{
              background: `${project.color}18`,
              border: `1px solid ${project.color}30`,
              color: project.color,
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <RiExternalLinkLine size={16} />
            Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard
