'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface INCIListProps {
  inci: string
  keyIngredients: string[]
}

export function INCIList({ inci, keyIngredients }: INCIListProps) {
  const [open, setOpen] = useState(false)

  const inciItems = inci.split(', ')

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="inci-list"
        className="cursor-pointer w-full flex items-center justify-between py-4 group"
        style={{
          background: 'none',
          border: 'none',
          borderTop: '1px solid rgba(11,37,69,0.1)',
          borderBottom: open ? 'none' : '1px solid rgba(11,37,69,0.1)',
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.72rem',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#0B2545',
          }}
        >
          Lista INCI
        </span>
        <ChevronDown
          size={16}
          style={{
            color: '#C9A96E',
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.3s ease',
          }}
          aria-hidden="true"
        />
      </button>

      <div
        id="inci-list"
        style={{
          maxHeight: open ? '500px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
          borderBottom: '1px solid rgba(11,37,69,0.1)',
        }}
      >
        <div className="py-5 space-y-4">
          {/* Key ingredients highlighted */}
          <div>
            <p
              className="eyebrow mb-3"
              style={{ fontSize: '0.58rem', color: '#C9A96E' }}
            >
              Ingredienti chiave
            </p>
            <div className="flex flex-wrap gap-2">
              {keyIngredients.map((ing) => (
                <span
                  key={ing}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.72rem',
                    padding: '4px 10px',
                    background: 'rgba(201,169,110,0.08)',
                    border: '1px solid rgba(201,169,110,0.3)',
                    color: '#8B6B35',
                    borderRadius: '2px',
                  }}
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Full INCI */}
          <div>
            <p
              className="eyebrow mb-3"
              style={{ fontSize: '0.58rem', color: '#8A7B6E' }}
            >
              Lista completa ingredienti (INCI)
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.75rem',
                lineHeight: 1.8,
                color: '#8A7B6E',
              }}
            >
              {inciItems.map((item, i) => (
                <span key={i}>
                  <span
                    style={{
                      color: keyIngredients.some((k) =>
                        item.toLowerCase().includes(k.toLowerCase().split(' ')[0])
                      )
                        ? '#8B6B35'
                        : '#8A7B6E',
                      fontWeight: keyIngredients.some((k) =>
                        item.toLowerCase().includes(k.toLowerCase().split(' ')[0])
                      )
                        ? 500
                        : 400,
                    }}
                  >
                    {item}
                  </span>
                  {i < inciItems.length - 1 && (
                    <span style={{ color: 'rgba(11,37,69,0.2)' }}>, </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
