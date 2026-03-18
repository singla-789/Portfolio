// src/hooks/useCursor.js
import { useEffect, useRef } from 'react'

export const useCursor = () => {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = mouseX - 6 + 'px'
      cursor.style.top = mouseY - 6 + 'px'
    }

    const animate = () => {
      followerX += (mouseX - followerX - 18) * 0.12
      followerY += (mouseY - followerY - 18) * 0.12
      follower.style.left = followerX + 'px'
      follower.style.top = followerY + 'px'
      requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouseMove)
    animate()

    const hoverables = document.querySelectorAll('a, button, [data-hover]')
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)'
        follower.style.width = '60px'
        follower.style.height = '60px'
        follower.style.borderColor = 'rgba(124, 58, 237, 0.8)'
      })
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)'
        follower.style.width = '36px'
        follower.style.height = '36px'
        follower.style.borderColor = 'rgba(124, 58, 237, 0.5)'
      })
    })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return { cursorRef, followerRef }
}
