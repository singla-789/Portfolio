// src/components/Experience/Experience.jsx
import { motion } from 'framer-motion'
import SectionWrapper, { fadeUp, staggerContainer } from '../UI/SectionWrapper'
import { experienceData } from '../../data/portfolioData'
import { RiBriefcaseLine, RiGraduationCapLine, RiMapPinLine, RiCalendarLine } from 'react-icons/ri'

const Experience = () => {
  return (
    <SectionWrapper id="experience" className="py-32 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 60% at 20% 50%, rgba(6,182,212,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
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
              <RiBriefcaseLine size={12} />
              Journey
            </span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="section-heading">
            Experience &{' '}
            <span className="gradient-text">Education</span>
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <div className="h-full bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" />
          </div>
          {/* Mobile left line */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-px">
            <div className="h-full bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" />
          </div>

          <div className="space-y-8">
            {experienceData.map((item, i) => {
              const isLeft = i % 2 === 0
              const Icon = item.type === 'experience' ? RiBriefcaseLine : RiGraduationCapLine

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft
                      ? 'md:flex-row'
                      : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Card - desktop */}
                  <div className={`md:w-[calc(50%-40px)] ${isLeft ? 'md:pr-0 md:mr-[40px]' : 'md:pl-0 md:ml-[40px]'} pl-12 md:pl-0`}>
                    <TimelineCard item={item} color={item.color} />
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 z-10">
                    <motion.div
                      whileInView={{ scale: [0, 1.3, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        background: `${item.color}25`,
                        border: `2px solid ${item.color}`,
                        boxShadow: `0 0 20px ${item.color}40`,
                      }}
                    >
                      <Icon size={16} style={{ color: item.color }} />
                    </motion.div>
                  </div>

                  {/* Mobile dot */}
                  <div className="md:hidden absolute left-0 top-6 z-10">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{
                        background: `${item.color}20`,
                        border: `1px solid ${item.color}50`,
                      }}
                    >
                      <Icon size={16} style={{ color: item.color }} />
                    </div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-[calc(50%-40px)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

const TimelineCard = ({ item, color }) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.01 }}
    className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden cursor-none"
  >
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{ background: `radial-gradient(ellipse at top left, ${color}10 0%, transparent 60%)` }}
    />
    <div
      className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
      style={{ background: `linear-gradient(90deg, transparent, ${color}50, transparent)` }}
    />

    <div className="relative z-10">
      {/* Type badge */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <span
          className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full"
          style={{ background: `${color}15`, color: color, border: `1px solid ${color}25` }}
        >
          {item.type === 'experience' ? '⚡ Experience' : '🎓 Education'}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-white/25">
          <RiCalendarLine size={11} />
          {item.period}
        </span>
      </div>

      <h3 className="font-display font-bold text-white text-lg leading-tight mb-1">{item.title}</h3>

      <div className="flex items-center gap-3 mb-4">
        <span className="font-body text-sm font-medium" style={{ color }}>{item.organization}</span>
        <span className="w-1 h-1 rounded-full bg-white/20" />
        <span className="flex items-center gap-1 font-mono text-xs text-white/25">
          <RiMapPinLine size={11} />
          {item.location}
        </span>
      </div>

      <p className="font-body text-sm text-white/40 leading-relaxed mb-5">{item.description}</p>

      <div className="flex flex-wrap gap-2">
        {item.highlights.map((h) => (
          <span
            key={h}
            className="font-mono text-[11px] px-2.5 py-1 rounded-full text-white/35 bg-white/4 border border-white/8"
          >
            {h}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
)

export default Experience
