// src/components/Footer/Footer.jsx
import { motion } from 'framer-motion'
import { personalInfo, navLinks } from '../../data/portfolioData'
import { RiGithubFill, RiLinkedinFill, RiMailLine, RiHeartFill } from 'react-icons/ri'

const Footer = () => {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-white/5 py-16 px-6">
      {/* Glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.4), transparent)' }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 opacity-80" />
                <div className="absolute inset-[2px] rounded-full bg-void flex items-center justify-center">
                  <span className="font-display font-black text-sm gradient-text">H</span>
                </div>
              </div>
              <span className="font-display font-bold text-white/80">
                Himanshu<span className="text-purple-400">.</span>
              </span>
            </motion.div>
            <p className="font-body text-sm text-white/30 leading-relaxed max-w-xs">
              Software Developer crafting elegant solutions at the intersection of backend power and frontend beauty.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs text-white/20 uppercase tracking-widest mb-5">Navigation</p>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map(link => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left font-body text-sm text-white/30 hover:text-white/70 transition-colors py-1"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="font-mono text-xs text-white/20 uppercase tracking-widest mb-5">Connect</p>
            <div className="flex gap-3 mb-6">
              {[
                { icon: RiGithubFill, href: personalInfo.github, color: '#a78bfa' },
                { icon: RiLinkedinFill, href: personalInfo.linkedin, color: '#60a5fa' },
                { icon: RiMailLine, href: `mailto:${personalInfo.email}`, color: '#67e8f9' },
              ].map(({ icon: Icon, href, color }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: `${color}12`,
                    border: `1px solid ${color}25`,
                  }}
                >
                  <Icon size={18} style={{ color }} />
                </motion.a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs text-white/25">{personalInfo.availability}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-white/20">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/20 flex items-center gap-1.5">
            Built with
            <RiHeartFill size={12} className="text-purple-500" />
            using React, Vite & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
