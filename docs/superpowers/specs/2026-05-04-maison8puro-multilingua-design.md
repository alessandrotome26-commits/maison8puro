# Maison 8 Puro — Sito Multilingua + Nuove Pagine

**Data:** 2026-05-04  
**Stato:** Approvato

---

## Obiettivo

Espandere il sito statico esistente (`index.html`) con:
1. Supporto multilingua (IT / EN / ES / FR)
2. Pagina Storia del brand
3. Pagina Distributori (B2B)
4. Nav aggiornato con dropdown lingua e link corretti

---

## Struttura file

```
maison8puro/
├── index.html                  ← IT homepage (esistente, migliorata)
├── storia.html                 ← IT storia brand (nuova)
├── distributori.html           ← IT pagina B2B (nuova)
├── en/
│   ├── index.html              ← EN homepage
│   ├── our-story.html          ← EN storia
│   └── distributors.html       ← EN B2B
├── es/
│   ├── index.html              ← ES homepage
│   ├── nuestra-historia.html   ← ES storia
│   └── distribuidores.html     ← ES B2B
└── fr/
    ├── index.html              ← FR homepage
    ├── notre-histoire.html     ← FR storia
    └── distributeurs.html      ← FR B2B
```

Totale: **12 file HTML**. Stesso stile visivo per tutti, solo testo cambia.

---

## Nav aggiornato

**Voci:** COLLEZIONE · STORIA · B2B · [IT ▾]

- **COLLEZIONE** → `https://www.maison8puro.com/shop/` (esterno, invariato)
- **STORIA** → `storia.html` (era `javascript:void(0)`)
- **B2B** → `distributori.html` (era `javascript:void(0)`)
- **[IT ▾]** → dropdown con EN / ES / FR, porta alla versione lingua della pagina corrente

### Dropdown lingua — comportamento

Ogni pagina conosce il proprio path relativo. Il dropdown costruisce il link corretto:
- Da `index.html` → `en/index.html`, `es/index.html`, `fr/index.html`
- Da `storia.html` → `en/our-story.html`, `es/nuestra-historia.html`, `fr/notre-histoire.html`
- Da `distributori.html` → `en/distributors.html`, ecc.

Implementazione: attributo `data-lang-*` sul `<nav>` o JS inline con oggetto di mapping per pagina.

---

## Pagina Storia

**File:** `storia.html` + traduzioni

### Sezioni

| # | Sezione | Contenuto |
|---|---------|-----------|
| 1 | **Hero** | Titolo: *"Una casa dove le passioni diventano rituali"* — stesso stile hero homepage, sfondo beige, font Fraunces |
| 2 | **Origine** | Fondato nel 2017 a Treviso, Italia. Testo basato su chi-siamo ufficiale: *"Maison8Puro nasce dall'incontro di passioni e idee…"* |
| 3 | **I 3 Pilastri** | Grid 3 colonne: Rituali antichi · Natura + Scienza · Ricetta per ogni capello |
| 4 | **Il simbolo dell'8** | L'infinito applicato alla cura — equilibrio tra natura e contemporaneo. Riusa l'animazione liquid canvas |
| 5 | **Ingredienti** | Selezione ingredienti italiani dalla costellazione esistente (Melissa, ecc.) con provenienza |
| 6 | **CTA doppio** | → Scopri le linee · → Diventa distributore |

### Stile
Mantiene identità visiva homepage: palette `--bg #F1ECE2`, font Fraunces + Inter, oro `#A8804A`, animazioni in-view.

---

## Pagina Distributori

**File:** `distributori.html` + traduzioni

### Sezioni

| # | Sezione | Contenuto |
|---|---------|-----------|
| 1 | **Hero** | *"Porta l'eccellenza di Treviso nel tuo mercato"* — sfondo navy scuro, testo chiaro |
| 2 | **Brand in numeri** | Fondato 2017 · 4 linee · Ingredienti italiani selezionati · Made in Italy |
| 3 | **Perché distribuire M8P** | Posizionamento premium · Risultati professionali · Impatto emotivo · Margini interessanti |
| 4 | **Cosa offriamo** | Supporto marketing · Formazione · Materiali POS · Esclusiva territoriale (negoziabile) |
| 5 | **Territori** | Testo: "Siamo presenti in Italia. Stiamo selezionando partner in Europa, Middle East e America Latina." |
| 6 | **Form contatto** | Campi: Nome · Azienda · Paese · Canale (farmacia / salon / online / altro) · Messaggio. Action: `mailto:info@maison8puro.com` |

### Stile
Hero con sfondo navy (`#0d1b2a`) come nella homepage originale. Resto della pagina su beige come homepage.

---

## Traduzioni

Lingua master: **IT** (italiano). Tutte le altre sono traduzione fedele.

| Pagina | IT | EN | ES | FR |
|--------|----|----|----|----|
| Homepage | `index.html` | `en/index.html` | `es/index.html` | `fr/index.html` |
| Storia | `storia.html` | `en/our-story.html` | `es/nuestra-historia.html` | `fr/notre-histoire.html` |
| Distributori | `distributori.html` | `en/distributors.html` | `es/distribuidores.html` | `fr/distributeurs.html` |

Testi UI fissi da tradurre: nav voci, CTA bottoni, label form, sezione nomi.

---

## Miglioramenti homepage esistente

- Nav: aggiorna href Storia e B2B + aggiunge dropdown lingua
- Nessun cambio stilistico (bug già corretti nel deploy precedente)

---

## Ordine di implementazione

1. `index.html` IT — aggiorna nav (Storia, B2B, dropdown lingua)
2. `storia.html` IT — pagina completa
3. `distributori.html` IT — pagina completa
4. `en/` — traduzioni EN di tutte e 3
5. `es/` — traduzioni ES
6. `fr/` — traduzioni FR
7. Deploy su Vercel — aggiorna `vercel.json` per servire le cartelle lingua

---

## vercel.json aggiornato

```json
{
  "buildCommand": null,
  "outputDirectory": ".",
  "framework": null,
  "cleanUrls": true,
  "trailingSlash": false,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Cache-Control", "value": "public, max-age=3600, s-maxage=86400" }
      ]
    }
  ]
}
```

---

## Fuori scope

- CMS o sistema di gestione contenuti
- Backend per il form (usa mailto per ora)
- Rilevamento automatico lingua browser (può essere aggiunto in futuro)
- Animazioni diverse per lingua
