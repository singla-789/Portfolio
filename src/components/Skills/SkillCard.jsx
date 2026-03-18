// src/components/Skills/SkillCard.jsx
import { motion } from 'framer-motion'
import { FaReact, FaHtml5, FaCss3Alt } from 'react-icons/fa'
import { IoLogoJavascript } from 'react-icons/io5'
import { SiTailwindcss, SiGit, SiFramer, SiVite } from 'react-icons/si'

const iconMap = {
  FaReact,
  IoLogoJavascript,
  SiTailwindcss,
  FaHtml5,
  FaCss3Alt,
  SiFramer,
  SiGit,
  SiVite,
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const SkillCard = ({ skill, index }) => {
  const IconComponent = iconMap[skill.icon]

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden cursor-none"
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at top left, ${skill.color}15 0%, transparent 60%)`,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${skill.color}60, transparent)`,
        }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-4 flex items-center justify-between">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
            style={{
              background: `${skill.color}18`,
              border: `1px solid ${skill.color}25`,
            }}
          >
            {IconComponent && (
              <IconComponent
                size={24}
                style={{ color: skill.color }}
                className="group-hover:scale-110 transition-transform duration-300"
              />
            )}
          </div>
          <span
            className="font-mono text-xs px-2 py-1 rounded-full"
            style={{
              background: `${skill.color}15`,
              color: skill.color,
              border: `1px solid ${skill.color}25`,
            }}
          >
            {skill.category}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-display font-bold text-white/90 text-lg mb-1">{skill.name}</h3>
        <p className="font-body text-xs text-white/30 leading-relaxed mb-5">{skill.description}</p>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="font-mono text-[10px] text-white/20 uppercase tracking-wider">Proficiency</span>
            <span className="font-mono text-xs" style={{ color: skill.color }}>{skill.level}%</span>
          </div>
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
                boxShadow: `0 0 8px ${skill.color}60`,
              }}
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default SkillCard
