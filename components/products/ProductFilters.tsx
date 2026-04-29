'use client'

import type { ProductLine } from '@/types'
import { lineInfo } from '@/lib/products'

interface ProductFiltersProps {
  active: ProductLine | 'all'
  onChange: (line: ProductLine | 'all') => void
  counts: Record<string, number>
}

const tabs: { key: ProductLine | 'all'; label: string }[] = [
  { key: 'all', label: 'Tutti' },
  { key: 'universale', label: lineInfo.universale.label },
  { key: 'rigenerante', label: lineInfo.rigenerante.label },
  { key: 'idratante', label: lineInfo.idratante.label },
  { key: 'pomposity', label: lineInfo.pomposity.label },
]

export function ProductFilters({ active, onChange, counts }: ProductFiltersProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filtra per linea"
    >
      {tabs.map(({ key, label }) => {
        const isActive = active === key
        const color = key !== 'all' ? lineInfo[key].color : '#C9A96E'
        const count = counts[key] ?? 0

        return (
          <button
            key={key}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className="cursor-pointer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.5rem 1.25rem',
              background: isActive ? '#0B2545' : 'transparent',
              border: `1px solid ${isActive ? '#0B2545' : 'rgba(11,37,69,0.18)'}`,
              borderRadius: '2px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.72rem',
              fontWeight: isActive ? 500 : 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: isActive ? '#FAF6F0' : '#8A7B6E',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = color
                e.currentTarget.style.color = color
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'rgba(11,37,69,0.18)'
                e.currentTarget.style.color = '#8A7B6E'
              }
            }}
          >
            {label}
            {key !== 'all' && (
              <span
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: isActive ? 'rgba(250,246,240,0.15)' : `${color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.58rem',
                  color: isActive ? 'rgba(250,246,240,0.7)' : color,
                }}
              >
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
