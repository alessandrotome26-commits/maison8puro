'use client'

import { useState } from 'react'

interface FormData {
  company: string
  country: string
  type: string
  salons: string
  brands: string
  email: string
  name: string
  message: string
}

const COUNTRIES = ['Italia', 'Francia', 'Germania', 'Spagna', 'Belgio', 'Paesi Bassi', 'Austria', 'Svizzera', 'Portogallo', 'Polonia', 'Altro']
const BUSINESS_TYPES = ['Distributore nazionale', 'Distributore regionale', 'Grossista', 'Catena di saloni', 'E-tailer specializzato', 'Rivenditore SPA/Hotel', 'Altro']

export function PartnershipForm() {
  const [form, setForm] = useState<FormData>({
    company: '', country: '', type: '', salons: '', brands: '', email: '', name: '', message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1500)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.875rem 1rem',
    background: 'rgba(250,246,240,0.04)',
    border: '1px solid rgba(201,169,110,0.15)',
    borderRadius: '2px',
    color: '#FAF6F0',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.88rem',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.65rem',
    fontWeight: 500,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'rgba(201,169,110,0.7)',
    display: 'block',
    marginBottom: '0.5rem',
  }

  if (status === 'success') {
    return (
      <div
        className="text-center py-16"
        style={{ animation: 'fade-up 0.6s ease both' }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '1px solid #C9A96E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
          aria-hidden="true"
        >
          <span style={{ color: '#C9A96E', fontSize: '1.5rem' }}>✦</span>
        </div>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.8rem',
            fontWeight: 300,
            color: '#FAF6F0',
            marginBottom: '0.75rem',
          }}
        >
          Richiesta ricevuta.
        </h3>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.88rem',
            color: 'rgba(250,246,240,0.5)',
            lineHeight: 1.7,
          }}
        >
          Il nostro team commerciale ti contatterà entro 48 ore lavorative.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Section: Azienda */}
      <div className="mb-8">
        <p
          className="eyebrow mb-5"
          style={{ color: 'rgba(201,169,110,0.7)', fontSize: '0.6rem', borderBottom: '1px solid rgba(201,169,110,0.1)', paddingBottom: '0.75rem' }}
        >
          La tua azienda
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="tf-name" style={labelStyle}>Nome e Cognome *</label>
            <input id="tf-name" type="text" value={form.name} onChange={set('name')} required placeholder="Es. Marco Rossi" style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
            />
          </div>
          <div>
            <label htmlFor="tf-email" style={labelStyle}>Email aziendale *</label>
            <input id="tf-email" type="email" value={form.email} onChange={set('email')} required placeholder="nome@azienda.com" style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
            />
          </div>
          <div>
            <label htmlFor="tf-company" style={labelStyle}>Nome azienda *</label>
            <input id="tf-company" type="text" value={form.company} onChange={set('company')} required placeholder="Es. Hair Distribution SRL" style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
            />
          </div>
          <div>
            <label htmlFor="tf-country" style={labelStyle}>Paese *</label>
            <select id="tf-country" value={form.country} onChange={set('country')} required
              style={{ ...inputStyle, cursor: 'pointer', color: form.country ? '#FAF6F0' : 'rgba(250,246,240,0.35)' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
            >
              <option value="" style={{ background: '#0B2545' }}>Seleziona paese</option>
              {COUNTRIES.map((c) => <option key={c} value={c} style={{ background: '#0B2545' }}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Section: Business */}
      <div className="mb-8">
        <p
          className="eyebrow mb-5"
          style={{ color: 'rgba(201,169,110,0.7)', fontSize: '0.6rem', borderBottom: '1px solid rgba(201,169,110,0.1)', paddingBottom: '0.75rem' }}
        >
          Profilo commerciale
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="tf-type" style={labelStyle}>Tipo di attività *</label>
            <select id="tf-type" value={form.type} onChange={set('type')} required
              style={{ ...inputStyle, cursor: 'pointer', color: form.type ? '#FAF6F0' : 'rgba(250,246,240,0.35)' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
            >
              <option value="" style={{ background: '#0B2545' }}>Seleziona tipo</option>
              {BUSINESS_TYPES.map((t) => <option key={t} value={t} style={{ background: '#0B2545' }}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="tf-salons" style={labelStyle}>N° di saloni / punti vendita</label>
            <input id="tf-salons" type="number" value={form.salons} onChange={set('salons')} placeholder="Es. 50" min="1"
              style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="tf-brands" style={labelStyle}>Brand attualmente distribuiti</label>
            <input id="tf-brands" type="text" value={form.brands} onChange={set('brands')} placeholder="Es. Davines, Oway, K18..." style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="mb-8">
        <label htmlFor="tf-message" style={labelStyle}>Messaggio (opzionale)</label>
        <textarea
          id="tf-message"
          value={form.message}
          onChange={set('message')}
          placeholder="Raccontaci la tua visione per questo brand nel tuo mercato..."
          rows={4}
          style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.15)' }}
        />
      </div>

      {/* Privacy */}
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.68rem',
          color: 'rgba(250,246,240,0.3)',
          lineHeight: 1.6,
          marginBottom: '1.5rem',
        }}
      >
        Inviando questo modulo accetti il trattamento dei tuoi dati ai sensi del GDPR. Utilizziamo i tuoi dati solo per rispondere alla tua richiesta.
      </p>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full justify-center"
        style={{ justifyContent: 'center' }}
      >
        {status === 'loading' ? (
          <span style={{ animation: 'loading-pulse 0.8s ease infinite' }}>Invio in corso···</span>
        ) : (
          <>Invia Richiesta di Partnership <span style={{ fontSize: '1rem' }}>→</span></>
        )}
      </button>
    </form>
  )
}
