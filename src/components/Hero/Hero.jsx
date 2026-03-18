// src/components/Hero/Hero.jsx
import { motion } from 'framer-motion'
import { personalInfo } from '../../data/portfolioData'
import { HiArrowDown } from 'react-icons/hi'
import { RiGithubFill, RiLinkedinFill } from 'react-icons/ri'
import OrbitRings from './OrbitRings'
import FloatingParticles from './FloatingParticles'

const Hero = () => {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Nebula orbs */}
      <div
        className="nebula-orb w-[600px] h-[600px]"
        style={{
          top: '-10%',
          right: '-10%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)',
          animationDelay: '0s',
        }}
      />
      <div
        className="nebula-orb w-[500px] h-[500px]"
        style={{
          bottom: '10%',
          left: '-5%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)',
          animationDelay: '3s',
          animationDuration: '10s',
        }}
      />
      <div
        className="nebula-orb w-[300px] h-[300px]"
        style={{
          top: '40%',
          left: '30%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
          animationDelay: '5s',
          animationDuration: '12s',
        }}
      />

      <FloatingParticles />
      <OrbitRings />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="section-tag">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {personalInfo.availability}
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display font-black leading-none tracking-tight mb-4">
            <span
              className="block text-white/10 text-[clamp(1rem,3vw,1.5rem)] font-mono font-light tracking-[0.3em] uppercase mb-3"
            >
              Hello, I'm
            </span>
            <span
              className="block gradient-text"
              style={{ fontSize: 'clamp(3rem, 10vw, 8rem)' }}
            >
              {personalInfo.name}
            </span>
          </h1>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-500" />
            <span className="font-body text-lg md:text-xl font-light text-white/60 tracking-widest uppercase">
              {personalInfo.title}
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-blue-500" />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="font-body text-base md:text-lg text-white/40 max-w-xl mx-auto leading-relaxed mb-12"
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            onClick={scrollToProjects}
            className="cosmic-btn-primary text-base px-10 py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
          </motion.button>
          <motion.button
            onClick={scrollToContact}
            className="cosmic-btn-secondary text-base px-10 py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social + Scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex flex-col items-center gap-8"
        >
          <div className="flex items-center gap-6">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="text-white/30 hover:text-purple-400 transition-colors duration-300"
            >
              <RiGithubFill size={24} />
            </a>
            <div className="h-4 w-px bg-white/10" />
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-white/30 hover:text-blue-400 transition-colors duration-300"
            >
              <RiLinkedinFill size={24} />
            </a>
            <div className="h-4 w-px bg-white/10" />
            <a
              href={`mailto:${personalInfo.email}`}
              className="font-mono text-xs text-white/30 hover:text-cyan-400 transition-colors duration-300 tracking-wider"
            >
              {personalInfo.email}
            </a>
          </div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-white/20 hover:text-white/40 transition-colors cursor-none"
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <HiArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-void to-transparent pointer-events-none" />
    </section>
  )
}

export default Hero
