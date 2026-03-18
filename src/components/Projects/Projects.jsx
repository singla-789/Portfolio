// src/components/Projects/Projects.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper, { fadeUp, staggerContainer } from '../UI/SectionWrapper'
import { projectsData } from '../../data/portfolioData'
import ProjectCard from './ProjectCard'
import { RiRocketLine } from 'react-icons/ri'

const Projects = () => {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <SectionWrapper id="projects" className="py-32 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.div variants={fadeUp} className="mb-6">
            <span className="section-tag">
              <RiRocketLine size={12} />
              Selected Work
            </span>
          </motion.div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.h2 variants={fadeUp} className="section-heading">
              Projects that{' '}
              <span className="gradient-text">matter</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="font-body text-white/30 max-w-xs text-sm leading-relaxed">
              A curated selection of full-stack applications built with care and purpose.
            </motion.p>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {projectsData.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isHovered={hoveredId === project.id}
              onHover={setHoveredId}
            />
          ))}
        </motion.div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-16"
        >
          <a
            href="https://github.com/himanshu-singla"
            target="_blank"
            rel="noreferrer"
            className="cosmic-btn-secondary inline-flex items-center gap-2"
          >
            <RiRocketLine size={16} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Projects
