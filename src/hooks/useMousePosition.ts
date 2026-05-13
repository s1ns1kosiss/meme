import { useEffect, useRef, useState } from 'react'
import { lerp } from '@/lib/utils'

interface MousePosition {
  x: number
  y: number
}

export function useMousePosition() {
  const [pos, setPos] = useState<MousePosition>({ x: -100, y: -100 })
  const [trailing, setTrailing] = useState<MousePosition>({ x: -100, y: -100 })
  const rawPos = useRef<MousePosition>({ x: -100, y: -100 })
  const trailingRef = useRef<MousePosition>({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawPos.current = { x: e.clientX, y: e.clientY }
      setPos({ x: e.clientX, y: e.clientY })
    }

    const animate = () => {
      trailingRef.current = {
        x: lerp(trailingRef.current.x, rawPos.current.x, 0.12),
        y: lerp(trailingRef.current.y, rawPos.current.y, 0.12),
      }
      setTrailing({ ...trailingRef.current })
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return { pos, trailing }
}
