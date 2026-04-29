'use client'

import { useEffect, useRef } from 'react'

interface StrandDividerProps {
  color?: string
  className?: string
}

export function StrandDivider({ color = '#C9A96E', className = '' }: StrandDividerProps) {
  const pathRef = useRef<SVGPathElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const path = pathRef.current
    const container = containerRef.current
    if (!path || !container) return

    const len = path.getTotalLength()
    path.style.strokeDasharray = `${len}`
    path.style.strokeDashoffset = `${len}`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(0.22, 1, 0.36, 1)'
          path.style.strokeDashoffset = '0'
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-8" fill="none">
        <path
          ref={pathRef}
          d="M 0,20 C 150,8 250,32 400,18 C 550,4 650,34 800,20 C 950,6 1050,30 1200,20"
          stroke={color}
          strokeWidth="1"
          opacity="0.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
