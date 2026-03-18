// src/components/Contact/Contact.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { fadeUp, staggerContainer } from '../UI/SectionWrapper'
import { personalInfo } from '../../data/portfolioData'
import { RiGithubFill, RiLinkedinFill, RiMailLine, RiSendPlaneLine, RiMapPinLine } from 'react-icons/ri'
import { HiOutlineChatAlt2 } from 'react-icons/hi'

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSent(true)
    setFormState({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const socials = [
    { icon: RiGithubFill, label: 'GitHub', href: personalInfo.github, color: '#a78bfa' },
    { icon: RiLinkedinFill, label: 'LinkedIn', href: personalInfo.linkedin, color: '#60a5fa' },
    { icon: RiMailLine, label: 'Email', href: `mailto:${personalInfo.email}`, color: '#67e8f9' },
  ]

  return (
    <SectionWrapper id="contact" className="py-32 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(124,58,237,0.08) 0%, transparent 70%)',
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
              <HiOutlineChatAlt2 size={12} />
              Get In Touch
            </span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="section-heading mb-4">
            Let's build something{' '}
            <span className="gradient-text">together</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="font-body text-white/40 max-w-md mx-auto">
            I'm always open to new opportunities, collaborations, and interesting conversations.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Info card */}
            <div className="glass-strong rounded-3xl p-8 border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

              <h3 className="font-display font-bold text-xl text-white mb-2">Say Hello 👋</h3>
              <p className="font-body text-sm text-white/40 leading-relaxed mb-8">
                Whether you have a project in mind, want to collaborate, or just want to connect — my inbox is always open.
              </p>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center shrink-0">
                    <RiMailLine size={18} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-white/20 uppercase tracking-wider mb-0.5">Email</p>
                    <a href={`mailto:${personalInfo.email}`} className="font-body text-sm text-white/60 hover:text-purple-400 transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <RiMapPinLine size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-white/20 uppercase tracking-wider mb-0.5">Location</p>
                    <p className="font-body text-sm text-white/60">{personalInfo.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="glass-strong rounded-3xl p-6 border border-white/5">
              <p className="font-mono text-xs text-white/20 uppercase tracking-wider mb-5">Find me on</p>
              <div className="space-y-3">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/4 transition-all group"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
                      style={{
                        background: `${color}15`,
                        border: `1px solid ${color}25`,
                      }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <span className="font-body text-sm text-white/50 group-hover:text-white/80 transition-colors">{label}</span>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white/20 text-xs">↗</span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="glass-strong rounded-3xl p-8 border border-white/5 relative overflow-hidden h-full">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

              <h3 className="font-display font-bold text-xl text-white mb-8">Send a message</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <InputField
                    label="Your Name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    label="Your Email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <InputField
                  label="Subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={formState.subject}
                  onChange={handleChange}
                  required
                />

                <div>
                  <label className="block font-mono text-xs text-white/30 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or idea..."
                    value={formState.message}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white/70 placeholder-white/20 resize-none transition-all duration-300"
                    style={{ outline: 'none' }}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={sending || sent}
                  className={`w-full cosmic-btn-primary py-4 flex items-center justify-center gap-3 text-base ${(sending || sent) ? 'opacity-80' : ''}`}
                  whileHover={!sending && !sent ? { scale: 1.02 } : {}}
                  whileTap={!sending && !sent ? { scale: 0.98 } : {}}
                >
                  {sent ? (
                    <>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Message Sent!
                    </>
                  ) : sending ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <RiSendPlaneLine size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}

const InputField = ({ label, name, type, placeholder, value, onChange, required }) => (
  <div>
    <label className="block font-mono text-xs text-white/30 uppercase tracking-wider mb-2">
      {label}
    </label>
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white/70 placeholder-white/20 transition-all duration-300"
      style={{ outline: 'none' }}
    />
  </div>
)

export default Contact
