# Design: Framer Motion + 21st.dev Upgrade — maison8puro

**Data:** 2026-04-29  
**Approccio approvato:** B — Framer Motion globale + nuove sezioni con 21st.dev

---

## Obiettivo

Sostituire le animazioni CSS scroll-reveal con Framer Motion (più robusto, orchestra-bile, accessibile), e aggiungere due sezioni mancanti (testimonials, press strip) e un upgrade alla pagina prodotto (tabs), costruiti con 21st.dev.

---

## Parte 1 — Hero entrance → Framer Motion

**File:** `components/home/Hero.tsx`

Attualmente le animazioni di entrata del Hero usano CSS keyframes con `animation-delay` fissi (2.6s, 2.7s, 2.8s…). Questo è fragile e non gestisce `prefers-reduced-motion`.

**Design:**
- Creare un oggetto `variants` con `container` (staggerChildren: 0.1s) e `item` (y: 40 → 0, opacity: 0 → 1)
- Wrappare eyebrow, h1 (ogni riga), divider, subtitle, CTA, stats in `motion.div` con variant `item`
- Il canvas hair animation rimane invariato (usa già requestAnimationFrame nativo)
- Il magnetic button hook rimane invariato
- La marquee strip rimane CSS (è già performante)

**Easing:** `[0.22, 1, 0.36, 1]` (corrisponde all'attuale `--ease-pour`)

---

## Parte 2 — Scroll reveal globale → useInView

**File:** tutti i componenti in `components/home/`, `components/layout/Footer.tsx`  
**File nuovo:** `lib/animations.ts`

Attualmente le animazioni scroll usano classi CSS `.scroll-reveal`, `.scroll-reveal-left`, `.scroll-reveal-scale` con `animation-timeline: view()`. Il fallback JS è un `IntersectionObserver` separato in `layout.tsx`.

**Design:**
- Creare `lib/animations.ts` con variants riutilizzabili: `fadeUp`, `fadeLeft`, `fadeRight`, `scaleUp`, `staggerContainer`
- Ogni componente home importa `motion` da framer-motion e `useInView` da framer-motion
- Pattern uniforme: `motion.div` con `variants={fadeUp}` + `initial="hidden"` + `animate={inView ? "visible" : "hidden"}`
- Rimuovere le classi `.scroll-reveal*` da `globals.css` e dal markup
- Rimuovere il fallback IntersectionObserver da `layout.tsx`

**Threshold:** `0.15` (coerente con l'attuale range CSS `entry 0% entry 28%`)

---

## Parte 3 — Testimonials carousel

**File nuovo:** `components/home/Testimonials.tsx`  
**File modificato:** `app/page.tsx` (inserimento tra IngredientsShowcase e Manifesto)

**Design:**
- 4 testimonials mockup (parrucchieri/saloni italiani): nome, ruolo, città, citazione, stelle
- 3 cards visibili su desktop, 1 su mobile
- Auto-scroll ogni 4 secondi, pausa on hover
- Navigation dots cliccabili
- Palette: sfondo cream `#FAF6F0`, card bianche con bordo sottile, stelle gold
- Costruito con 21st.dev (componente carousel/testimonial)
- Entrance animation con Framer Motion `useInView` + `staggerChildren`

**Dati:** hardcodati in `lib/content.ts` (no API)

---

## Parte 4 — Press strip "Come visto su"

**File nuovo:** `components/home/PressStrip.tsx`  
**File modificato:** `app/page.tsx` (inserimento dopo Hero, prima di BrandStory)

**Design:**
- Strip sottile (~80px) con 5-6 loghi placeholder di riviste/media (Cosmoprof, Vogue Italia, Marie Claire, Grazia, Wella Trends)
- Sfondo cream `#FAF6F0`, bordi top/bottom sottili
- Loghi in testo (Cormorant Garamond, opacity bassa) — nessuna immagine esterna
- Scroll infinito automatico (duplicazione array, stesso pattern della marquee hero)
- Costruito con 21st.dev (componente logo strip / marquee)

---

## Parte 5 — Product detail tabs

**File modificato:** `app/prodotti/[slug]/page.tsx`

Attualmente Benefici, Come si usa e INCI sono tutti visibili in sequenza verticale nella colonna destra, rendendo la pagina lunga.

**Design:**
- Tab bar con 3 tab: "Benefici" · "Come si usa" · "Ingredienti"
- Tab attivo: sottolineatura gold, testo navy
- Cambio contenuto con Framer Motion `AnimatePresence` (fade + leggero translateY)
- L'`INCIList` component esistente si sposta dentro il tab "Ingredienti"
- La sezione "Come si usa" (con bordo sinistro gold) si sposta dentro il tab
- I benefici rimangono nella prima tab
- Costruito con 21st.dev (componente tabs)
- Stato tab gestito con `useState`

---

## Architettura

```
lib/
  animations.ts          ← variants Framer condivisi (NUOVO)

components/home/
  Hero.tsx               ← migrazione a Framer Motion
  BrandStory.tsx         ← useInView + motion.div
  StatsSection.tsx       ← useInView + motion.div
  ProductLines.tsx       ← useInView + motion.div
  IngredientsShowcase.tsx← useInView + motion.div
  Testimonials.tsx       ← NUOVO (21st.dev + Framer)
  Manifesto.tsx          ← useInView + motion.div
  Newsletter.tsx         ← useInView + motion.div
  PressStrip.tsx         ← NUOVO (21st.dev)

components/layout/
  Footer.tsx             ← useInView + motion.div

app/
  page.tsx               ← aggiunta Testimonials + PressStrip
  prodotti/[slug]/
    page.tsx             ← tab UI (21st.dev + Framer AnimatePresence)

app/
  globals.css            ← rimozione classi scroll-reveal*
  layout.tsx             ← rimozione fallback IntersectionObserver
```

---

## Vincoli

- Il canvas hair animation in Hero resta intatto (nativo, performance-critical)
- Il magnetic button hook resta intatto
- Il LenisProvider resta invariato
- Nessuna nuova dipendenza: `framer-motion` è già in `package.json`
- StatsSection mantiene il suo `useCountUp` + IntersectionObserver (è funzionale, non visivo)

---

## Ordine di implementazione

1. `lib/animations.ts` — variants base
2. `Hero.tsx` — migrazione Framer
3. Tutti i componenti home — useInView
4. `Footer.tsx` — useInView
5. `globals.css` + `layout.tsx` — pulizia
6. `PressStrip.tsx` — 21st.dev
7. `Testimonials.tsx` — 21st.dev
8. `page.tsx` — inserimento nuove sezioni
9. `prodotti/[slug]/page.tsx` — tab UI
