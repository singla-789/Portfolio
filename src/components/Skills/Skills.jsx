// src/components/Skills/Skills.jsx
import { motion } from 'framer-motion'
import SectionWrapper, { fadeUp, staggerContainer } from '../UI/SectionWrapper'
import { skillsData } from '../../data/portfolioData'
import SkillCard from './SkillCard'
import { RiSparklingLine } from 'react-icons/ri'

const categories = ['All', 'Backend', 'Frontend', 'Database', 'Tools']

const Skills = () => {
  return (
    <SectionWrapper id="skills" className="py-32 px-6">
      {/* Section background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 40% at 50% 50%, rgba(37,99,235,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <span className="section-tag">
              <RiSparklingLine size={12} />
              Technical Skills
            </span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="section-heading mb-4">
            Tools of my{' '}
            <span className="gradient-text">craft</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="font-body text-white/40 max-w-md mx-auto">
            Technologies and tools I use to build robust, scalable applications
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {skillsData.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} index={i} />
          ))}
        </motion.div>

        {/* Orbital skill visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24 relative"
        >
          <div className="glass-strong rounded-3xl p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.4) 0%, transparent 60%)',
              }}
            />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

            <p className="font-mono text-xs text-purple-400 uppercase tracking-widest mb-3">Currently Exploring</p>
            <div className="flex flex-wrap justify-center gap-3 relative z-10">
              {['Microservices', 'Docker', 'Kubernetes', 'TypeScript', 'Next.js', 'Redis', 'GraphQL', 'AWS'].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-2 glass rounded-full font-mono text-sm text-white/50 hover:text-white/80 border border-white/5 hover:border-purple-500/30 transition-all cursor-none"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Skills
