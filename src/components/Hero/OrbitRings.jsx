// src/components/Hero/OrbitRings.jsx
import { motion } from 'framer-motion'

const OrbitRings = () => {
  const rings = [
    { size: 320, duration: 20, delay: 0, dotColor: '#a78bfa', dotSize: 6, opacity: 0.12 },
    { size: 500, duration: 35, delay: -10, dotColor: '#60a5fa', dotSize: 5, opacity: 0.08 },
    { size: 680, duration: 50, delay: -20, dotColor: '#67e8f9', dotSize: 4, opacity: 0.06 },
  ]

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      {rings.map((ring, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: ring.size,
            height: ring.size,
            border: `1px solid rgba(167, 139, 250, ${ring.opacity})`,
          }}
        >
          {/* Orbit dot */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: ring.dotSize,
              height: ring.dotSize,
              background: ring.dotColor,
              boxShadow: `0 0 10px ${ring.dotColor}, 0 0 20px ${ring.dotColor}`,
              top: '50%',
              left: '50%',
              marginTop: -ring.dotSize / 2,
              marginLeft: -ring.dotSize / 2,
              transformOrigin: `${-ring.size / 2 + ring.dotSize / 2}px 0`,
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: ring.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: ring.delay,
            }}
          />
        </div>
      ))}

      {/* Center glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: 120,
          height: 120,
          background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)',
          filter: 'blur(10px)',
        }}
      />
    </div>
  )
}

export default OrbitRings
