// src/components/About/About.jsx
import { motion } from 'framer-motion'
import SectionWrapper, { fadeUp, staggerContainer } from '../UI/SectionWrapper'
import { aboutData, personalInfo } from '../../data/portfolioData'
import { RiMapPinLine, RiCodeSSlashLine, RiBriefcaseLine } from 'react-icons/ri'
import { HiOutlineLightBulb } from 'react-icons/hi'

const About = () => {
  return (
    <SectionWrapper id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Avatar card */}
            <div className="relative">
              {/* Glow blob behind */}
              <div
                className="absolute -inset-8 rounded-3xl opacity-30"
                style={{
                  background: 'radial-gradient(ellipse, rgba(124,58,237,0.4) 0%, transparent 70%)',
                  filter: 'blur(30px)',
                }}
              />

              <div className="glass-strong rounded-3xl p-8 relative glow-border">
                {/* Profile placeholder */}
                <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-purple-900/40 to-blue-900/30 border border-white/5 flex items-center justify-center mb-8 relative overflow-hidden">
                  {/* Orbit decoration */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="absolute w-48 h-48 rounded-full border border-purple-500/20"
                      style={{ animation: 'orbitRing 15s linear infinite' }}
                    />
                    <div
                      className="absolute w-64 h-64 rounded-full border border-blue-500/15"
                      style={{ animation: 'orbitRing 25s linear infinite reverse' }}
                    />
                  </div>

                  {/* Initial avatar */}
                  <div className="relative z-10 text-center">
                    <div
                      className="w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl font-display font-black"
                      style={{
                        background: 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(37,99,235,0.5))',
                        border: '2px solid rgba(124,58,237,0.4)',
                        boxShadow: '0 0 40px rgba(124,58,237,0.3)',
                      }}
                    >
                      <span className="gradient-text">H</span>
                    </div>
                    <p className="font-display font-bold text-white text-xl">{personalInfo.name}</p>
                    <p className="font-body text-white/40 text-sm mt-1">{personalInfo.title}</p>
                    <div className="flex items-center justify-center gap-2 mt-2 text-white/30 text-sm">
                      <RiMapPinLine size={14} />
                      <span className="font-mono">{personalInfo.location}</span>
                    </div>
                  </div>
                </div>

                {/* Highlight grid */}
                <div className="grid grid-cols-2 gap-3">
                  {aboutData.highlights.slice(0, 4).map((h, i) => (
                    <div key={i} className="glass rounded-xl p-3">
                      <p className="font-mono text-[10px] text-purple-400 uppercase tracking-wider mb-1">{h.label}</p>
                      <p className="font-body text-xs text-white/70 leading-snug">{h.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUp} className="mb-6">
              <span className="section-tag">
                <RiCodeSSlashLine size={12} />
                About Me
              </span>
            </motion.div>

            <motion.h2 variants={fadeUp} className="section-heading mb-8">
              Passionate about{' '}
              <span className="gradient-text">crafting</span>{' '}
              great software
            </motion.h2>

            <motion.div variants={fadeUp} className="space-y-4 mb-10">
              <p className="font-body text-white/50 leading-relaxed">
                {aboutData.intro}
              </p>
              {aboutData.paragraphs.map((p, i) => (
                <p key={i} className="font-body text-white/40 leading-relaxed">
                  {p}
                </p>
              ))}
            </motion.div>

            {/* Objective card */}
            <motion.div
              variants={fadeUp}
              className="glass rounded-2xl p-6 border border-purple-500/15 relative overflow-hidden mb-8"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
              <div className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <HiOutlineLightBulb className="text-purple-400" size={16} />
                </div>
                <div>
                  <p className="font-mono text-xs text-purple-400 uppercase tracking-wider mb-2">Career Objective</p>
                  <p className="font-body text-sm text-white/50 leading-relaxed">{aboutData.objective}</p>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="flex gap-8">
              {[
                { number: '4+', label: 'Projects Built' },
                { number: '2+', label: 'Years Coding' },
                { number: '8+', label: 'Technologies' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="font-display font-black text-3xl gradient-text">{stat.number}</p>
                  <p className="font-body text-xs text-white/30 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default About
