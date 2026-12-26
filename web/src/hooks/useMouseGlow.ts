import { useEffect, useState } from 'react'

export function useMouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [enabled, setEnabled] = useState(() => window.matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const onChange = () => setEnabled(mq.matches)
    mq.addEventListener('change', onChange)

    const onMove = (e: MouseEvent) => {
      if (mq.matches) setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      mq.removeEventListener('change', onChange)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return { position, enabled }
}
