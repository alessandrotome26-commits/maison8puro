'use client'

import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailsRef = useRef<HTMLDivElement[]>([])
  const [isPointer, setIsPointer] = useState(false)

  const TRAIL_COUNT = 5

  useEffect(() => {
    // Only on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = -100, my = -100
    let rx = -100, ry = -100
    const trailPos = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }))
    let rafId: number

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY

      const target = e.target as HTMLElement
      const cursorStyle = window.getComputedStyle(target).cursor
      setIsPointer(cursorStyle === 'pointer' || target.tagName === 'A' || target.tagName === 'BUTTON')
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      // Dot follows instantly
      if (dot) {
        dot.style.left = `${mx}px`
        dot.style.top = `${my}px`
      }

      // Ring lags behind
      rx = lerp(rx, mx, 0.18)
      ry = lerp(ry, my, 0.18)
      if (ring) {
        ring.style.left = `${rx}px`
        ring.style.top = `${ry}px`
      }

      // Trail positions — each follows the previous
      trailPos[0].x = lerp(trailPos[0].x, mx, 0.25)
      trailPos[0].y = lerp(trailPos[0].y, my, 0.25)
      for (let i = 1; i < TRAIL_COUNT; i++) {
        trailPos[i].x = lerp(trailPos[i].x, trailPos[i - 1].x, 0.55)
        trailPos[i].y = lerp(trailPos[i].y, trailPos[i - 1].y, 0.55)
      }
      trailsRef.current.forEach((el, i) => {
        if (el) {
          el.style.left = `${trailPos[i].x}px`
          el.style.top = `${trailPos[i].y}px`
          el.style.opacity = `${(1 - i / TRAIL_COUNT) * 0.35}`
        }
      })

      rafId = requestAnimationFrame(tick)
    }

    document.addEventListener('mousemove', onMouseMove)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Trail strands */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { if (el) trailsRef.current[i] = el }}
          aria-hidden="true"
          className="fixed z-[9996] pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            width: `${4 - i * 0.5}px`,
            height: `${16 - i * 2}px`,
            borderRadius: '9999px',
            background: `rgba(201, 169, 110, ${0.6 - i * 0.1})`,
            transform: `translate(-50%, -50%) rotate(${i * 15}deg)`,
            transition: `opacity 0.1s ease`,
            left: '-100px',
            top: '-100px',
          }}
        />
      ))}

      {/* Outer ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed z-[9997] pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{
          width: isPointer ? '44px' : '32px',
          height: isPointer ? '44px' : '32px',
          borderRadius: '50%',
          border: `1px solid rgba(201, 169, 110, ${isPointer ? 0.8 : 0.45})`,
          transition: 'width 0.3s cubic-bezier(0.34,1.56,0.64,1), height 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s ease',
          left: '-100px',
          top: '-100px',
        }}
      />

      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{
          width: isPointer ? '6px' : '5px',
          height: isPointer ? '6px' : '5px',
          borderRadius: '50%',
          background: isPointer ? '#C9A96E' : '#C9A96E',
          boxShadow: '0 0 8px rgba(201, 169, 110, 0.6)',
          transition: 'width 0.2s ease, height 0.2s ease',
          left: '-100px',
          top: '-100px',
        }}
      />
    </>
  )
}
