// src/components/UI/Cursor.jsx
import { useEffect, useRef } from 'react'

const Cursor = () => {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0
    let rafId

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`
    }

    const animate = () => {
      followerX += (mouseX - followerX - 18) * 0.1
      followerY += (mouseY - followerY - 18) * 0.1
      follower.style.transform = `translate(${followerX}px, ${followerY}px)`
      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMove)
    animate()

    const onEnter = () => {
      cursor.style.width = '20px'
      cursor.style.height = '20px'
      cursor.style.background = '#a78bfa'
      follower.style.width = '56px'
      follower.style.height = '56px'
      follower.style.borderColor = 'rgba(167,139,250,0.8)'
    }

    const onLeave = () => {
      cursor.style.width = '12px'
      cursor.style.height = '12px'
      cursor.style.background = '#7c3aed'
      follower.style.width = '36px'
      follower.style.height = '36px'
      follower.style.borderColor = 'rgba(124,58,237,0.5)'
    }

    const attachListeners = () => {
      document.querySelectorAll('a, button, [data-hover], input, textarea').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    attachListeners()
    const mutationObs = new MutationObserver(attachListeners)
    mutationObs.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
      mutationObs.disconnect()
    }
  }, [])

  // Hide on touch devices
  if ('ontouchstart' in window) return null

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[99999] rounded-full mix-blend-screen"
        style={{
          width: '12px',
          height: '12px',
          background: '#7c3aed',
          transition: 'width 0.2s, height 0.2s, background 0.2s',
          willChange: 'transform',
        }}
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 pointer-events-none z-[99998] rounded-full"
        style={{
          width: '36px',
          height: '36px',
          border: '1px solid rgba(124,58,237,0.5)',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s',
          willChange: 'transform',
        }}
      />
    </>
  )
}

export default Cursor
