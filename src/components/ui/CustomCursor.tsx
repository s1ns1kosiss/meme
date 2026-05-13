import { useEffect, useState } from 'react'
import { useMousePosition } from '@/hooks/useMousePosition'
import { isTouchDevice } from '@/lib/utils'

export function CustomCursor() {
  const { pos, trailing } = useMousePosition()
  const [hovered, setHovered] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (isTouchDevice()) return

    const onEnter = () => setHovered(true)
    const onLeave = () => setHovered(false)
    const onOut = () => setHidden(true)
    const onOver = () => setHidden(false)

    const interactives = document.querySelectorAll('a, button, [data-cursor]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    document.addEventListener('mouseleave', onOut)
    document.addEventListener('mouseenter', onOver)

    const observer = new MutationObserver(() => {
      const els = document.querySelectorAll('a, button, [data-cursor]')
      els.forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
      document.removeEventListener('mouseleave', onOut)
      document.removeEventListener('mouseenter', onOver)
      observer.disconnect()
    }
  }, [])

  if (isTouchDevice()) return null

  return (
    <>
      <div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#F8F8FF',
          opacity: hidden ? 0 : 1,
          transition: 'opacity 0.2s',
        }}
      />
      <div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          transform: `translate(${trailing.x - 20}px, ${trailing.y - 20}px)`,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: `2px solid ${hovered ? '#7C3AED' : 'rgba(124,58,237,0.5)'}`,
          background: hovered ? 'rgba(124,58,237,0.1)' : 'transparent',
          opacity: hidden ? 0 : 1,
          transition: 'width 0.3s, height 0.3s, border-color 0.3s, background 0.3s, opacity 0.2s',
          ...(hovered && { width: 56, height: 56, transform: `translate(${trailing.x - 28}px, ${trailing.y - 28}px)` }),
        }}
      />
    </>
  )
}
