'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { INCIList } from '@/components/products/INCIList'

interface Props {
  benefits: string[]
  usage: string
  inci: string
  keyIngredients: string[]
  lineColor: string
}

const TABS = ['Benefici', 'Come si usa', 'Ingredienti'] as const
type Tab = typeof TABS[number]

export function ProductDetailTabs({ benefits, usage, inci, keyIngredients, lineColor }: Props) {
  const [active, setActive] = useState<Tab>('Benefici')

  return (
    <div>
      {/* Tab bar */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(11,37,69,0.1)', marginBottom: '1.5rem' }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            style={{
              padding: '0.75rem 1.25rem 0.65rem',
              background: 'none',
              border: 'none',
              borderBottom: active === tab ? `2px solid ${lineColor}` : '2px solid transparent',
              marginBottom: '-1px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.72rem',
              fontWeight: active === tab ? 500 : 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: active === tab ? '#0B2545' : 'rgba(11,37,69,0.4)',
              cursor: 'pointer',
              transition: 'color 0.2s ease, border-color 0.2s ease',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {active === 'Benefici' && (
            <ul className="space-y-2 list-none">
              {benefits.map((b) => (
                <li key={b} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.82rem', color: '#2A2A2A' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: lineColor, flexShrink: 0 }} aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          )}

          {active === 'Come si usa' && (
            <div style={{ padding: '1rem 1.25rem', background: 'rgba(11,37,69,0.04)', borderLeft: `2px solid ${lineColor}`, borderRadius: '0 2px 2px 0' }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.82rem', lineHeight: 1.7, color: '#5A4A3A' }}>
                {usage}
              </p>
            </div>
          )}

          {active === 'Ingredienti' && (
            <INCIList inci={inci} keyIngredients={keyIngredients} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
