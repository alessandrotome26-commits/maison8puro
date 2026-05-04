# Maison 8 Puro — Multilingua + Nuove Pagine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aggiungere supporto IT/EN/ES/FR, creare pagina Storia e pagina Distributori, ciascuna in 4 lingue. Deploy su Vercel.

**Architecture:** 12 file HTML statici (3 pagine × 4 lingue). Il file sorgente master è `/Users/irina/Downloads/index.html` (già fixato e deployato). Le nuove pagine `storia.html` e `distributori.html` condividono la palette e i font della homepage ma sono file autonomi e più leggeri. Ogni pagina definisce una costante `LANG_URLS` per il dropdown lingua.

**Tech Stack:** HTML5 · CSS3 · Vanilla JS · Vercel static · Google Fonts (Fraunces + Inter) · Working dir: `/Users/irina/Downloads/`

---

## File da creare / modificare

```
/Users/irina/Downloads/
├── index.html              MODIFY  — fix Est. 2017, nav link Storia/B2B, dropdown lingua
├── storia.html             CREATE  — pagina Storia IT
├── distributori.html       CREATE  — pagina Distributori IT
├── en/
│   ├── index.html          CREATE  — homepage EN
│   ├── our-story.html      CREATE  — storia EN
│   └── distributors.html   CREATE  — distributori EN
├── es/
│   ├── index.html          CREATE  — homepage ES
│   ├── nuestra-historia.html CREATE
│   └── distribuidores.html CREATE
└── fr/
    ├── index.html          CREATE  — homepage FR
    ├── notre-histoire.html CREATE
    └── distributeurs.html  CREATE
```

---

## Snippet condiviso: Nav con dropdown lingua

Questo snippet va inserito/sostituito in **ogni** pagina. Cambia solo gli `href` in `LANG_URLS` e le voci testo del nav.

### HTML nav (IT — homepage)
```html
<nav class="nav">
  <a class="logo" href="/index.html">Maison <span>8</span> Puro</a>
  <div class="nav-r">
    <a href="/storia.html">Storia</a>
    <a href="/distributori.html">B2B</a>
    <div class="lang-switch">
      <button class="lang-btn" onclick="toggleLang()" aria-expanded="false">IT ▾</button>
      <div class="lang-menu" id="langMenu">
        <a id="lnk-en">EN</a>
        <a id="lnk-es">ES</a>
        <a id="lnk-fr">FR</a>
      </div>
    </div>
  </div>
</nav>
```

### CSS dropdown (aggiungere dopo il blocco `.nav` esistente in ogni pagina)
```css
.lang-switch { position: relative; }
.lang-btn {
  background: none;
  border: 1px solid rgba(255,255,255,0.35);
  color: rgba(255,255,255,0.95);
  font-family: 'Inter', sans-serif;
  font-size: 9px;
  font-weight: 400;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  padding: 4px 10px;
  cursor: pointer;
  transition: opacity 0.2s;
}
.lang-btn:hover { opacity: 0.6; }
.lang-menu {
  display: none;
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  background: rgba(13,27,42,0.97);
  mix-blend-mode: normal;
  border: 1px solid rgba(255,255,255,0.1);
  min-width: 56px;
  z-index: 200;
}
.lang-menu.open { display: flex; flex-direction: column; }
.lang-menu a {
  color: rgba(255,255,255,0.7);
  font-family: 'Inter', sans-serif;
  font-size: 9px;
  letter-spacing: 0.25em;
  padding: 8px 14px;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.15s;
}
.lang-menu a:hover { color: #fff; }
@media (max-width: 900px) { .lang-switch { display: none; } }
```

### JS dropdown (aggiungere in fondo a ogni `<script>`, prima di `</script>`)
```javascript
// Language switcher
(function() {
  function toggleLang() {
    var m = document.getElementById('langMenu');
    var b = document.querySelector('.lang-btn');
    var open = m.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
  }
  window.toggleLang = toggleLang;
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.lang-switch')) {
      document.getElementById('langMenu').classList.remove('open');
      var b = document.querySelector('.lang-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    }
  });
  if (typeof LANG_URLS !== 'undefined') {
    document.getElementById('lnk-en').href = LANG_URLS.en;
    document.getElementById('lnk-es').href = LANG_URLS.es;
    document.getElementById('lnk-fr').href = LANG_URLS.fr;
  }
})();
```

---

## Task 1 — Aggiorna index.html (nav + Est. 2017)

**File:** `/Users/irina/Downloads/index.html`

- [ ] **1.1 — Correggi "Est. 2026" → "Est. 2017"**

  Trova e sostituisci:
  ```
  OLD: Haircare ・ Made in Italy ・ Est. 2026
  NEW: Haircare ・ Made in Italy ・ Est. 2017
  ```

- [ ] **1.2 — Sostituisci il nav esistente**

  Trova:
  ```html
  <nav class="nav">
    <a class="logo" href="#">Maison <span>8</span> Puro</a>
    <div class="nav-r">
      <a href="https://www.maison8puro.com/shop/">Collezione</a>
      <a href="javascript:void(0)">Storia</a>
      <a href="javascript:void(0)">B2B</a>
    </div>
  </nav>
  ```
  Sostituisci con:
  ```html
  <nav class="nav">
    <a class="logo" href="/index.html">Maison <span>8</span> Puro</a>
    <div class="nav-r">
      <a href="https://www.maison8puro.com/shop/">Collezione</a>
      <a href="/storia.html">Storia</a>
      <a href="/distributori.html">B2B</a>
      <div class="lang-switch">
        <button class="lang-btn" onclick="toggleLang()" aria-expanded="false">IT ▾</button>
        <div class="lang-menu" id="langMenu">
          <a id="lnk-en">EN</a>
          <a id="lnk-es">ES</a>
          <a id="lnk-fr">FR</a>
        </div>
      </div>
    </div>
  </nav>
  ```

- [ ] **1.3 — Aggiorna "Area Trade" → link distributori**

  Trova:
  ```html
  <a class="ghost" href="#">Area Trade</a>
  ```
  Sostituisci con:
  ```html
  <a class="ghost" href="/distributori.html">Area Trade →</a>
  ```

- [ ] **1.4 — Aggiungi CSS dropdown** nel blocco CSS, subito dopo il blocco `.nav-r a:hover`:
  ```css
  .lang-switch { position: relative; }
  .lang-btn {
    background: none;
    border: 1px solid rgba(255,255,255,0.35);
    color: rgba(255,255,255,0.95);
    font-family: 'Inter', sans-serif;
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    padding: 4px 10px;
    cursor: pointer;
    transition: opacity 0.2s;
  }
  .lang-btn:hover { opacity: 0.6; }
  .lang-menu {
    display: none;
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    background: rgba(13,27,42,0.97);
    mix-blend-mode: normal;
    border: 1px solid rgba(255,255,255,0.1);
    min-width: 56px;
    z-index: 200;
  }
  .lang-menu.open { display: flex; flex-direction: column; }
  .lang-menu a {
    color: rgba(255,255,255,0.7);
    font-family: 'Inter', sans-serif;
    font-size: 9px;
    letter-spacing: 0.25em;
    padding: 8px 14px;
    text-decoration: none;
    cursor: pointer;
    transition: color 0.15s;
  }
  .lang-menu a:hover { color: #fff; }
  @media (max-width: 900px) { .lang-switch { display: none; } }
  ```

- [ ] **1.5 — Aggiungi LANG_URLS + JS dropdown** prima della chiusura `</script>` (in fondo all'unico blocco script):
  ```javascript
  var LANG_URLS = {en: '/en/index.html', es: '/es/index.html', fr: '/fr/index.html'};
  (function() {
    function toggleLang() {
      var m = document.getElementById('langMenu');
      var b = document.querySelector('.lang-btn');
      var open = m.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    }
    window.toggleLang = toggleLang;
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.lang-switch')) {
        document.getElementById('langMenu').classList.remove('open');
        var b = document.querySelector('.lang-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
    document.getElementById('lnk-en').href = LANG_URLS.en;
    document.getElementById('lnk-es').href = LANG_URLS.es;
    document.getElementById('lnk-fr').href = LANG_URLS.fr;
  })();
  ```

- [ ] **1.6 — Verifica visiva**
  Apri `/Users/irina/Downloads/index.html` in browser. Verifica:
  - Nav mostra: COLLEZIONE · STORIA · B2B · [IT ▾]
  - Click "IT ▾" apre dropdown con EN / ES / FR
  - Click fuori dal dropdown lo chiude
  - "Est. 2017" nell'hero tag
  - "Area Trade →" in fondo alla pagina

- [ ] **1.7 — Commit**
  ```bash
  cd /Users/irina/Downloads
  git add index.html 2>/dev/null || true
  ```
  _(Il deploy avviene nel Task 7 dopo aver completato tutti i file)_

---

## Task 2 — Crea storia.html (IT)

**File:** `/Users/irina/Downloads/storia.html` (nuovo)

- [ ] **2.1 — Crea il file**

  Scrivi `/Users/irina/Downloads/storia.html` con il seguente contenuto completo:

  ```html
  <!DOCTYPE html>
  <html lang="it">
  <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>La nostra storia — Maison 8 Puro</title>
  <meta name="description" content="Fondata nel 2017 a Treviso, Maison 8 Puro nasce dall'incontro di passioni, rituali antichi e scienza moderna.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@200;300;400;500&display=swap" rel="stylesheet">
  <style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #F1ECE2;
    --bg2: #E8E0D0;
    --ink: #15110B;
    --ink2: rgba(21,17,11,0.5);
    --ink3: rgba(21,17,11,0.12);
    --gold: #A8804A;
    --navy: #0d1b2a;
  }
  html { background: var(--bg); color: var(--ink); font-family: 'Inter', sans-serif; font-weight: 300; -webkit-font-smoothing: antialiased; }
  body { overflow-x: hidden; }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: clamp(20px,3vw,32px) clamp(24px,4vw,48px);
    mix-blend-mode: difference;
  }
  .nav .logo {
    font-family: 'Fraunces', serif; font-weight: 400; font-size: 14px;
    letter-spacing: 0.2em; color: rgba(255,255,255,0.95);
    text-decoration: none; text-transform: uppercase;
  }
  .nav .logo span { font-style: italic; }
  .nav-r { display: flex; gap: clamp(20px,3vw,40px); align-items: center; }
  .nav-r a {
    font-size: 9px; font-weight: 400; letter-spacing: 0.3em;
    text-transform: uppercase; color: rgba(255,255,255,0.95);
    text-decoration: none; transition: opacity 0.2s;
  }
  .nav-r a:hover { opacity: 0.6; }
  .lang-switch { position: relative; }
  .lang-btn {
    background: none; border: 1px solid rgba(255,255,255,0.35);
    color: rgba(255,255,255,0.95); font-family: 'Inter', sans-serif;
    font-size: 9px; font-weight: 400; letter-spacing: 0.3em;
    text-transform: uppercase; padding: 4px 10px; cursor: pointer; transition: opacity 0.2s;
  }
  .lang-btn:hover { opacity: 0.6; }
  .lang-menu {
    display: none; position: absolute; top: calc(100% + 10px); right: 0;
    background: rgba(13,27,42,0.97); mix-blend-mode: normal;
    border: 1px solid rgba(255,255,255,0.1); min-width: 56px; z-index: 200;
  }
  .lang-menu.open { display: flex; flex-direction: column; }
  .lang-menu a {
    color: rgba(255,255,255,0.7); font-family: 'Inter', sans-serif;
    font-size: 9px; letter-spacing: 0.25em; padding: 8px 14px;
    text-decoration: none; cursor: pointer; transition: color 0.15s;
  }
  .lang-menu a:hover { color: #fff; }
  @media (max-width: 900px) { .lang-switch { display: none; } }

  /* HERO */
  .s-hero {
    min-height: 100vh; display: flex; flex-direction: column;
    justify-content: flex-end; padding: clamp(80px,12vw,140px) clamp(32px,8vw,120px) clamp(60px,8vw,100px);
    background: var(--bg);
  }
  .s-hero .eyebrow {
    font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 28px;
  }
  .s-hero h1 {
    font-family: 'Fraunces', serif; font-weight: 300;
    font-size: clamp(48px,8vw,110px); line-height: 0.9;
    letter-spacing: -0.02em; color: var(--ink);
    max-width: 14ch;
  }
  .s-hero h1 em { font-style: italic; color: var(--gold); }
  .s-hero .sub {
    margin-top: 40px; font-size: 11px; letter-spacing: 0.3em;
    text-transform: uppercase; color: var(--ink2);
  }

  /* SECTIONS */
  .s-block {
    padding: clamp(80px,10vw,140px) clamp(32px,8vw,120px);
    max-width: 1200px;
  }
  .s-block .label {
    font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--gold); display: block; margin-bottom: 32px;
  }
  .s-block h2 {
    font-family: 'Fraunces', serif; font-weight: 300;
    font-size: clamp(32px,5vw,64px); line-height: 1.05;
    letter-spacing: -0.02em; margin-bottom: 32px;
  }
  .s-block h2 em { font-style: italic; color: var(--gold); }
  .s-block p {
    font-size: clamp(15px,1.6vw,17px); line-height: 1.8;
    color: var(--ink2); max-width: 60ch;
  }
  .s-origin-meta {
    display: flex; gap: 48px; margin-top: 48px; flex-wrap: wrap;
  }
  .s-origin-meta .meta-item { display: flex; flex-direction: column; gap: 6px; }
  .s-origin-meta .meta-val {
    font-family: 'Fraunces', serif; font-size: clamp(32px,4vw,52px);
    font-weight: 300; color: var(--gold); line-height: 1;
  }
  .s-origin-meta .meta-key {
    font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--ink2);
  }
  .divider { width: 40px; height: 0.5px; background: var(--ink3); margin: 0 clamp(32px,8vw,120px); }

  /* PILLARS */
  .s-pillars { padding: clamp(80px,10vw,140px) clamp(32px,8vw,120px); background: var(--bg2); }
  .s-pillars .label {
    font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--gold); display: block; margin-bottom: 48px;
  }
  .pillars-grid {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: clamp(24px,4vw,60px);
  }
  @media (max-width: 768px) { .pillars-grid { grid-template-columns: 1fr; } }
  .pillar { border-top: 0.5px solid var(--ink3); padding-top: 28px; }
  .pillar .num {
    font-family: 'Fraunces', serif; font-size: 36px; font-weight: 300;
    color: var(--gold); line-height: 1; margin-bottom: 20px;
  }
  .pillar h3 {
    font-family: 'Fraunces', serif; font-size: clamp(18px,2vw,24px);
    font-weight: 400; letter-spacing: -0.01em; margin-bottom: 14px;
  }
  .pillar h3 em { font-style: italic; }
  .pillar p { font-size: 14px; line-height: 1.75; color: var(--ink2); }

  /* SYMBOL */
  .s-symbol {
    padding: clamp(80px,10vw,140px) clamp(32px,8vw,120px);
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
  }
  @media (max-width: 900px) { .s-symbol { grid-template-columns: 1fr; } }
  .s-symbol .label {
    font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--gold); display: block; margin-bottom: 28px;
  }
  .s-symbol h2 {
    font-family: 'Fraunces', serif; font-weight: 300;
    font-size: clamp(28px,4vw,52px); line-height: 1.05;
    letter-spacing: -0.02em; margin-bottom: 24px;
  }
  .s-symbol h2 em { font-style: italic; color: var(--gold); }
  .s-symbol p { font-size: 15px; line-height: 1.8; color: var(--ink2); max-width: 50ch; }
  .symbol-mark {
    font-family: 'Fraunces', serif; font-size: clamp(120px,20vw,260px);
    font-weight: 300; color: rgba(168,128,74,0.15); line-height: 1;
    text-align: center; user-select: none;
  }

  /* INGREDIENTS */
  .s-ingredients { padding: clamp(80px,10vw,140px) clamp(32px,8vw,120px); }
  .s-ingredients .label {
    font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--gold); display: block; margin-bottom: 48px;
  }
  .ing-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(220px,1fr));
    gap: 0; border-top: 0.5px solid var(--ink3);
  }
  .ing-item {
    border-bottom: 0.5px solid var(--ink3); border-right: 0.5px solid var(--ink3);
    padding: 28px 24px;
  }
  .ing-item:nth-child(3n) { border-right: none; }
  @media (max-width: 768px) { .ing-item { border-right: none; } }
  .ing-name {
    font-family: 'Fraunces', serif; font-size: 18px; font-weight: 400;
    margin-bottom: 6px;
  }
  .ing-name em { font-style: italic; color: var(--gold); }
  .ing-origin { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink2); }

  /* CTA */
  .s-cta {
    padding: clamp(80px,10vw,140px) clamp(32px,8vw,120px);
    background: var(--navy); display: flex; flex-direction: column;
    align-items: flex-start; gap: 40px;
  }
  .s-cta h2 {
    font-family: 'Fraunces', serif; font-weight: 300; font-style: italic;
    font-size: clamp(36px,6vw,80px); color: rgba(255,255,255,0.9);
    line-height: 1; letter-spacing: -0.02em;
  }
  .cta-buttons { display: flex; gap: 20px; flex-wrap: wrap; }
  .cta-buttons .primary {
    font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase;
    color: var(--navy); background: var(--gold); padding: 14px 32px;
    text-decoration: none; transition: opacity 0.2s;
  }
  .cta-buttons .primary:hover { opacity: 0.85; }
  .cta-buttons .ghost {
    font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase;
    color: rgba(255,255,255,0.7); border: 0.5px solid rgba(255,255,255,0.3);
    padding: 14px 32px; text-decoration: none; transition: color 0.2s, border-color 0.2s;
  }
  .cta-buttons .ghost:hover { color: #fff; border-color: rgba(255,255,255,0.6); }

  /* FOOTER */
  .s-footer {
    padding: 28px clamp(32px,8vw,120px);
    display: flex; justify-content: space-between; align-items: center;
    font-size: 10px; letter-spacing: 0.2em; color: var(--ink2);
    border-top: 0.5px solid var(--ink3);
  }
  .s-footer a { color: inherit; text-decoration: none; }
  @media (max-width: 600px) { .s-footer { flex-direction: column; gap: 8px; text-align: center; } }
  </style>
  </head>
  <body>

  <!-- NAV -->
  <nav class="nav">
    <a class="logo" href="/index.html">Maison <span>8</span> Puro</a>
    <div class="nav-r">
      <a href="https://www.maison8puro.com/shop/">Collezione</a>
      <a href="/storia.html" style="opacity:1">Storia</a>
      <a href="/distributori.html">B2B</a>
      <div class="lang-switch">
        <button class="lang-btn" onclick="toggleLang()" aria-expanded="false">IT ▾</button>
        <div class="lang-menu" id="langMenu">
          <a id="lnk-en">EN</a>
          <a id="lnk-es">ES</a>
          <a id="lnk-fr">FR</a>
        </div>
      </div>
    </div>
  </nav>

  <!-- HERO -->
  <section class="s-hero">
    <p class="eyebrow">— La nostra storia</p>
    <h1>Una casa dove le passioni diventano <em>rituali.</em></h1>
    <p class="sub">Maison 8 Puro · Treviso, Italia · Est. 2017</p>
  </section>

  <div class="divider"></div>

  <!-- ORIGIN -->
  <section class="s-block">
    <span class="label">— 01 / Origine</span>
    <h2>Nata a <em>Treviso,</em><br>nel 2017.</h2>
    <p>Maison8Puro nasce dall'incontro di passioni e idee. Una casa — come suggerisce il nome — dove ogni prodotto è il risultato di ricerca profonda, ispirazione da terre antiche e rispetto per la tradizione. Metodi e rituali tramandati nel tempo, fonte di arricchimento interiore e punto di partenza per ogni formula.</p>
    <div class="s-origin-meta">
      <div class="meta-item">
        <span class="meta-val">2017</span>
        <span class="meta-key">Anno di fondazione</span>
      </div>
      <div class="meta-item">
        <span class="meta-val">Treviso</span>
        <span class="meta-key">Italia</span>
      </div>
      <div class="meta-item">
        <span class="meta-val">4</span>
        <span class="meta-key">Linee di prodotto</span>
      </div>
      <div class="meta-item">
        <span class="meta-val">12</span>
        <span class="meta-key">Principi attivi botanici</span>
      </div>
    </div>
  </section>

  <div class="divider"></div>

  <!-- PILLARS -->
  <section class="s-pillars">
    <span class="label">— 02 / I pilastri</span>
    <div class="pillars-grid">
      <div class="pillar">
        <div class="num">01</div>
        <h3>Rituali <em>antichi</em></h3>
        <p>La ricerca di sensazioni, profumi e rituali provenienti da terre antiche e lontane. Ogni formula porta con sé una storia e un luogo.</p>
      </div>
      <div class="pillar">
        <div class="num">02</div>
        <h3>Natura <em>+</em> Scienza</h3>
        <p>La perfetta fusione tra la purezza di ingredienti naturali e l'uso sapiente e cosciente della scienza. Nessun compromesso.</p>
      </div>
      <div class="pillar">
        <div class="num">03</div>
        <h3>Per ogni <em>capello</em></h3>
        <p>Una ricetta unica per la cura e la bellezza di tutti i tipi di capelli. Risultati professionali con impatto emotivo.</p>
      </div>
    </div>
  </section>

  <div class="divider"></div>

  <!-- SYMBOL -->
  <section class="s-symbol">
    <div>
      <span class="label">— 03 / Il simbolo</span>
      <h2>Otto.<br>L'<em>infinito</em> che respira.</h2>
      <p>Nella cultura giapponese, 八 (hachi) è il numero della prosperità e della rinascita continua. Coricato diventa ∞ — il simbolo dell'eternità. È il ciclo del capello che muore e rinasce ogni stagione. La promessa di Maison 8 Puro.</p>
    </div>
    <div class="symbol-mark">8</div>
  </section>

  <div class="divider"></div>

  <!-- INGREDIENTS -->
  <section class="s-ingredients">
    <span class="label">— 04 / Botanica selezionata</span>
    <div class="ing-grid">
      <div class="ing-item"><div class="ing-name">Spirulina</div><div class="ing-origin">Oceani del Pacifico</div></div>
      <div class="ing-item"><div class="ing-name"><em>Centella Asiatica</em></div><div class="ing-origin">India · Sri Lanka</div></div>
      <div class="ing-item"><div class="ing-name">Curcuma</div><div class="ing-origin">India</div></div>
      <div class="ing-item"><div class="ing-name"><em>Acido Ialuronico</em></div><div class="ing-origin">Fermentazione biotecnologica</div></div>
      <div class="ing-item"><div class="ing-name">Fieno Greco</div><div class="ing-origin">Mediterraneo · Italia</div></div>
      <div class="ing-item"><div class="ing-name"><em>Argan</em></div><div class="ing-origin">Marocco</div></div>
      <div class="ing-item"><div class="ing-name">Crambe Abyssinica</div><div class="ing-origin">Etiopia</div></div>
      <div class="ing-item"><div class="ing-name"><em>Ginseng</em></div><div class="ing-origin">Corea</div></div>
      <div class="ing-item"><div class="ing-name">Melissa</div><div class="ing-origin">Toscana · Italia</div></div>
      <div class="ing-item"><div class="ing-name"><em>Cheratina Vegetale</em></div><div class="ing-origin">Grano · Italia</div></div>
      <div class="ing-item"><div class="ing-name">Amla</div><div class="ing-origin">India</div></div>
      <div class="ing-item"><div class="ing-name"><em>Pomegranate</em></div><div class="ing-origin">Sicilia · Italia</div></div>
    </div>
  </section>

  <!-- CTA -->
  <section class="s-cta">
    <h2>Scopri la collezione.</h2>
    <div class="cta-buttons">
      <a class="primary" href="https://www.maison8puro.com/shop/">Scopri le linee →</a>
      <a class="ghost" href="/distributori.html">Diventa distributore</a>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="s-footer">
    <span>© 2017–2026 Maison 8 Puro</span>
    <span><a href="mailto:info@maison8puro.com">info@maison8puro.com</a></span>
  </footer>

  <script>
  var LANG_URLS = {en: '/en/our-story.html', es: '/es/nuestra-historia.html', fr: '/fr/notre-histoire.html'};
  (function() {
    function toggleLang() {
      var m = document.getElementById('langMenu');
      var b = document.querySelector('.lang-btn');
      var open = m.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    }
    window.toggleLang = toggleLang;
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.lang-switch')) {
        document.getElementById('langMenu').classList.remove('open');
        var b = document.querySelector('.lang-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
    document.getElementById('lnk-en').href = LANG_URLS.en;
    document.getElementById('lnk-es').href = LANG_URLS.es;
    document.getElementById('lnk-fr').href = LANG_URLS.fr;
  })();
  </script>
  </body>
  </html>
  ```

- [ ] **2.2 — Verifica visiva**
  Apri `file:///Users/irina/Downloads/storia.html` in browser. Verifica:
  - Nav funziona con dropdown IT ▾
  - Sezione Hero visibile con titolo e "Est. 2017"
  - 4 card numeri (2017, Treviso, 4 linee, 12 botanici)
  - 3 pilastri in griglia
  - Griglia 12 ingredienti
  - CTA navy in fondo

---

## Task 3 — Crea distributori.html (IT)

**File:** `/Users/irina/Downloads/distributori.html` (nuovo)

- [ ] **3.1 — Crea il file**

  Scrivi `/Users/irina/Downloads/distributori.html`:

  ```html
  <!DOCTYPE html>
  <html lang="it">
  <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Distributori — Maison 8 Puro</title>
  <meta name="description" content="Diventa distributore di Maison 8 Puro. Porta il haircare italiano di eccellenza nel tuo mercato.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@200;300;400;500&display=swap" rel="stylesheet">
  <style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #F1ECE2; --bg2: #E8E0D0; --ink: #15110B;
    --ink2: rgba(21,17,11,0.5); --ink3: rgba(21,17,11,0.12);
    --gold: #A8804A; --navy: #0d1b2a;
  }
  html { background: var(--navy); color: var(--ink); font-family: 'Inter', sans-serif; font-weight: 300; -webkit-font-smoothing: antialiased; }
  body { overflow-x: hidden; }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: clamp(20px,3vw,32px) clamp(24px,4vw,48px);
    mix-blend-mode: difference;
  }
  .nav .logo {
    font-family: 'Fraunces', serif; font-weight: 400; font-size: 14px;
    letter-spacing: 0.2em; color: rgba(255,255,255,0.95);
    text-decoration: none; text-transform: uppercase;
  }
  .nav .logo span { font-style: italic; }
  .nav-r { display: flex; gap: clamp(20px,3vw,40px); align-items: center; }
  .nav-r a {
    font-size: 9px; font-weight: 400; letter-spacing: 0.3em;
    text-transform: uppercase; color: rgba(255,255,255,0.95);
    text-decoration: none; transition: opacity 0.2s;
  }
  .nav-r a:hover { opacity: 0.6; }
  .lang-switch { position: relative; }
  .lang-btn {
    background: none; border: 1px solid rgba(255,255,255,0.35);
    color: rgba(255,255,255,0.95); font-family: 'Inter', sans-serif;
    font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase;
    padding: 4px 10px; cursor: pointer; transition: opacity 0.2s;
  }
  .lang-btn:hover { opacity: 0.6; }
  .lang-menu {
    display: none; position: absolute; top: calc(100% + 10px); right: 0;
    background: rgba(13,27,42,0.97); mix-blend-mode: normal;
    border: 1px solid rgba(255,255,255,0.1); min-width: 56px; z-index: 200;
  }
  .lang-menu.open { display: flex; flex-direction: column; }
  .lang-menu a {
    color: rgba(255,255,255,0.7); font-family: 'Inter', sans-serif;
    font-size: 9px; letter-spacing: 0.25em; padding: 8px 14px;
    text-decoration: none; cursor: pointer; transition: color 0.15s;
  }
  .lang-menu a:hover { color: #fff; }
  @media (max-width: 900px) { .lang-switch { display: none; } }

  /* HERO navy */
  .d-hero {
    min-height: 100vh; background: var(--navy);
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: clamp(80px,12vw,140px) clamp(32px,8vw,120px) clamp(60px,8vw,100px);
  }
  .d-hero .eyebrow {
    font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 28px;
  }
  .d-hero h1 {
    font-family: 'Fraunces', serif; font-weight: 300;
    font-size: clamp(44px,7vw,100px); line-height: 0.95;
    letter-spacing: -0.02em; color: rgba(255,255,255,0.92); max-width: 16ch;
  }
  .d-hero h1 em { font-style: italic; color: var(--gold); }
  .d-hero .sub {
    margin-top: 40px; font-size: 11px; letter-spacing: 0.3em;
    text-transform: uppercase; color: rgba(255,255,255,0.4);
  }

  /* SECTIONS beige */
  .d-block {
    background: var(--bg);
    padding: clamp(80px,10vw,140px) clamp(32px,8vw,120px);
  }
  .d-block2 {
    background: var(--bg2);
    padding: clamp(80px,10vw,140px) clamp(32px,8vw,120px);
  }
  .d-label {
    font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--gold); display: block; margin-bottom: 40px;
  }
  .d-h2 {
    font-family: 'Fraunces', serif; font-weight: 300;
    font-size: clamp(32px,5vw,64px); line-height: 1.05;
    letter-spacing: -0.02em; margin-bottom: 32px;
  }
  .d-h2 em { font-style: italic; color: var(--gold); }
  .d-p { font-size: clamp(15px,1.6vw,17px); line-height: 1.8; color: var(--ink2); max-width: 60ch; }

  /* NUMBERS */
  .numbers-grid {
    display: grid; grid-template-columns: repeat(4,1fr); gap: 0;
    border-top: 0.5px solid var(--ink3); margin-top: 48px;
  }
  @media (max-width: 768px) { .numbers-grid { grid-template-columns: repeat(2,1fr); } }
  .num-item {
    border-right: 0.5px solid var(--ink3); border-bottom: 0.5px solid var(--ink3);
    padding: 32px 24px;
  }
  .num-item:last-child { border-right: none; }
  .num-val {
    font-family: 'Fraunces', serif; font-size: clamp(36px,5vw,60px);
    font-weight: 300; color: var(--gold); line-height: 1; margin-bottom: 8px;
  }
  .num-key { font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase; color: var(--ink2); }

  /* WHY / OFFER lists */
  .feat-grid {
    display: grid; grid-template-columns: repeat(2,1fr); gap: 0;
    border-top: 0.5px solid var(--ink3); margin-top: 48px;
  }
  @media (max-width: 768px) { .feat-grid { grid-template-columns: 1fr; } }
  .feat-item {
    border-bottom: 0.5px solid var(--ink3); border-right: 0.5px solid var(--ink3);
    padding: 32px;
  }
  .feat-item:nth-child(2n) { border-right: none; }
  .feat-item h3 {
    font-family: 'Fraunces', serif; font-size: 20px; font-weight: 400;
    margin-bottom: 10px;
  }
  .feat-item h3 em { font-style: italic; color: var(--gold); }
  .feat-item p { font-size: 13px; line-height: 1.75; color: var(--ink2); }

  /* FORM */
  .d-form { max-width: 600px; margin-top: 48px; display: flex; flex-direction: column; gap: 16px; }
  .d-form input, .d-form select, .d-form textarea {
    width: 100%; background: none;
    border: none; border-bottom: 0.5px solid var(--ink3);
    padding: 14px 0; font-family: 'Inter', sans-serif; font-size: 14px;
    font-weight: 300; color: var(--ink); outline: none;
    transition: border-color 0.2s;
  }
  .d-form input:focus, .d-form select:focus, .d-form textarea:focus {
    border-bottom-color: var(--gold);
  }
  .d-form input::placeholder, .d-form textarea::placeholder { color: var(--ink2); }
  .d-form select { appearance: none; cursor: pointer; color: var(--ink2); background: transparent; }
  .d-form select:valid { color: var(--ink); }
  .d-form textarea { resize: vertical; min-height: 100px; }
  .d-form button {
    align-self: flex-start; margin-top: 8px;
    background: none; border: 0.5px solid var(--ink);
    padding: 14px 40px; font-family: 'Inter', sans-serif;
    font-size: 9px; letter-spacing: 0.35em; text-transform: uppercase;
    color: var(--ink); cursor: pointer; transition: background 0.2s, color 0.2s;
  }
  .d-form button:hover { background: var(--ink); color: var(--bg); }

  /* FOOTER */
  .d-footer {
    padding: 28px clamp(32px,8vw,120px); background: var(--bg);
    display: flex; justify-content: space-between; align-items: center;
    font-size: 10px; letter-spacing: 0.2em; color: var(--ink2);
    border-top: 0.5px solid var(--ink3);
  }
  .d-footer a { color: inherit; text-decoration: none; }
  @media (max-width: 600px) { .d-footer { flex-direction: column; gap: 8px; text-align: center; } }
  </style>
  </head>
  <body>

  <!-- NAV -->
  <nav class="nav">
    <a class="logo" href="/index.html">Maison <span>8</span> Puro</a>
    <div class="nav-r">
      <a href="https://www.maison8puro.com/shop/">Collezione</a>
      <a href="/storia.html">Storia</a>
      <a href="/distributori.html" style="opacity:1">B2B</a>
      <div class="lang-switch">
        <button class="lang-btn" onclick="toggleLang()" aria-expanded="false">IT ▾</button>
        <div class="lang-menu" id="langMenu">
          <a id="lnk-en">EN</a>
          <a id="lnk-es">ES</a>
          <a id="lnk-fr">FR</a>
        </div>
      </div>
    </div>
  </nav>

  <!-- HERO -->
  <section class="d-hero">
    <p class="eyebrow">— Partnership &amp; Distribuzione</p>
    <h1>Porta l'eccellenza di <em>Treviso</em> nel tuo mercato.</h1>
    <p class="sub">Maison 8 Puro · Programma distributori · Est. 2017</p>
  </section>

  <!-- NUMBERS -->
  <section class="d-block">
    <span class="d-label">— Il brand in numeri</span>
    <div class="numbers-grid">
      <div class="num-item"><div class="num-val">2017</div><div class="num-key">Anno di fondazione</div></div>
      <div class="num-item"><div class="num-val">4</div><div class="num-key">Linee di prodotto</div></div>
      <div class="num-item"><div class="num-val">12</div><div class="num-key">Principi attivi botanici</div></div>
      <div class="num-item"><div class="num-val">100%</div><div class="num-key">Made in Italy</div></div>
    </div>
  </section>

  <!-- PERCHÉ -->
  <section class="d-block2">
    <span class="d-label">— Perché distribuire Maison 8 Puro</span>
    <div class="feat-grid">
      <div class="feat-item">
        <h3>Posizionamento <em>premium</em></h3>
        <p>Brand italiano di fascia alta, con identità visiva forte e riconoscibile. Si posiziona sopra il mass-market, con margini di distribuzione competitivi.</p>
      </div>
      <div class="feat-item">
        <h3>Risultati <em>misurabili</em></h3>
        <p>Formule con ingredienti botanici certificati, testate per efficacia professionale. I clienti tornano perché i risultati si vedono.</p>
      </div>
      <div class="feat-item">
        <h3>Made in <em>Italy</em></h3>
        <p>Prodotto a Treviso, nel cuore del Nord-Est italiano. L'origine è un valore concreto sui mercati internazionali.</p>
      </div>
      <div class="feat-item">
        <h3>Brand con <em>storia</em></h3>
        <p>Fondato nel 2017 su una filosofia chiara: natura, scienza e rituali. Una narrativa che si vende da sola ai consumatori consapevoli.</p>
      </div>
    </div>
  </section>

  <!-- COSA OFFRIAMO -->
  <section class="d-block">
    <span class="d-label">— Cosa offriamo al distributore</span>
    <div class="feat-grid">
      <div class="feat-item">
        <h3>Supporto <em>marketing</em></h3>
        <p>Materiali POS, asset digitali, campagne social condivise. Ti diamo tutto quello che serve per comunicare il brand.</p>
      </div>
      <div class="feat-item">
        <h3>Formazione <em>tecnica</em></h3>
        <p>Sessioni di formazione sui prodotti per il tuo team e i tuoi clienti. Conoscenza che si traduce in vendite.</p>
      </div>
      <div class="feat-item">
        <h3>Esclusiva <em>territoriale</em></h3>
        <p>I territori vengono assegnati in esclusiva. Sei l'unico referente nel tuo mercato — nessuna concorrenza interna.</p>
      </div>
      <div class="feat-item">
        <h3>Partnership <em>diretta</em></h3>
        <p>Lavori direttamente con il team Maison 8 Puro. Nessun intermediario, risposte rapide, relazione costruita nel tempo.</p>
      </div>
    </div>
  </section>

  <!-- TERRITORI -->
  <section class="d-block2">
    <span class="d-label">— Territori disponibili</span>
    <h2 class="d-h2">Stiamo cercando<br>i <em>partner giusti.</em></h2>
    <p class="d-p">Siamo presenti in Italia. Stiamo selezionando partner esclusivi in Europa, Middle East e America Latina. I territori vengono assegnati uno alla volta — scrivi per verificare la disponibilità nella tua area.</p>
  </section>

  <!-- FORM -->
  <section class="d-block">
    <span class="d-label">— Contattaci</span>
    <h2 class="d-h2">Inizia la<br><em>conversazione.</em></h2>
    <form class="d-form" action="mailto:info@maison8puro.com" method="post" enctype="text/plain">
      <input type="text" name="nome" placeholder="Nome e Cognome" required>
      <input type="text" name="azienda" placeholder="Azienda / Organizzazione" required>
      <input type="text" name="paese" placeholder="Paese" required>
      <select name="canale" required>
        <option value="" disabled selected>Canale di distribuzione</option>
        <option value="farmacia">Farmacia / Parafarmacia</option>
        <option value="salon">Salon / Parrucchieri</option>
        <option value="online">E-commerce / Online</option>
        <option value="retail">Retail / GDS</option>
        <option value="altro">Altro</option>
      </select>
      <textarea name="messaggio" placeholder="Raccontaci il tuo progetto e il mercato di riferimento..."></textarea>
      <button type="submit">Invia richiesta →</button>
    </form>
  </section>

  <!-- FOOTER -->
  <footer class="d-footer">
    <span>© 2017–2026 Maison 8 Puro</span>
    <span><a href="mailto:info@maison8puro.com">info@maison8puro.com</a></span>
  </footer>

  <script>
  var LANG_URLS = {en: '/en/distributors.html', es: '/es/distribuidores.html', fr: '/fr/distributeurs.html'};
  (function() {
    function toggleLang() {
      var m = document.getElementById('langMenu');
      var b = document.querySelector('.lang-btn');
      var open = m.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    }
    window.toggleLang = toggleLang;
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.lang-switch')) {
        document.getElementById('langMenu').classList.remove('open');
        var b = document.querySelector('.lang-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
    document.getElementById('lnk-en').href = LANG_URLS.en;
    document.getElementById('lnk-es').href = LANG_URLS.es;
    document.getElementById('lnk-fr').href = LANG_URLS.fr;
  })();
  </script>
  </body>
  </html>
  ```

- [ ] **3.2 — Verifica visiva**
  Apri `file:///Users/irina/Downloads/distributori.html`. Verifica:
  - Hero navy pieno con titolo e "Est. 2017"
  - Sezione numeri: 2017 / 4 / 12 / 100%
  - 4 feature "Perché" + 4 feature "Cosa offriamo"
  - Sezione Territori con testo
  - Form con tutti i campi (nome, azienda, paese, canale, messaggio, button)

---

## Task 4 — Traduzioni EN (3 file)

**Directory:** `/Users/irina/Downloads/en/` (creare se non esiste)

### Stringhe di traduzione EN

```
Nav:
  Collezione → Collection
  Storia → Our Story
  B2B → B2B
  IT ▾ → IT ▾  (resta IT su tutti — indica lingua origine, non corrente)
  EN ▾ (su pagine EN) → EN ▾

storia.html → our-story.html:
  "— La nostra storia" → "— Our story"
  "Una casa dove le passioni diventano rituali." → "A home where passions become rituals."
  "Maison 8 Puro · Treviso, Italia · Est. 2017" → "Maison 8 Puro · Treviso, Italy · Est. 2017"
  "— 01 / Origine" → "— 01 / Origin"
  "Nata a Treviso, nel 2017." → "Born in Treviso, in 2017."
  body paragraph → "Maison8Puro was born from the meeting of passions and ideas. A home — as the name suggests — where every product is the result of deep research, inspiration from ancient lands and respect for tradition. Techniques and rituals handed down through time, a source of inner enrichment and starting point for every formula."
  "Anno di fondazione" → "Founded"
  "Linee di prodotto" → "Product lines"
  "Principi attivi botanici" → "Active botanical ingredients"
  "— 02 / I pilastri" → "— 02 / The pillars"
  "Rituali antichi" → "Ancient Rituals"
  pillar 1 body → "The search for sensations, fragrances and rituals from ancient and distant lands. Each formula carries a story and a place."
  "Natura + Scienza" → "Nature + Science"
  pillar 2 body → "The perfect fusion of the purity of natural ingredients and the wise, conscious use of science. No compromise."
  "Per ogni capello" → "For every hair type"
  pillar 3 body → "A unique recipe for the care and beauty of all hair types. Professional results with emotional impact."
  "— 03 / Il simbolo" → "— 03 / The symbol"
  "Otto. L'infinito che respira." → "Eight. The infinity that breathes."
  symbol paragraph → "In Japanese culture, 八 (hachi) is the number of prosperity and continuous rebirth. On its side it becomes ∞ — the symbol of eternity. It is the cycle of hair that dies and is reborn each season. The promise of Maison 8 Puro."
  "— 04 / Botanica selezionata" → "— 04 / Selected botanicals"
  "Scopri la collezione." → "Discover the collection."
  "Scopri le linee →" → "Discover the lines →"
  "Diventa distributore" → "Become a distributor"
  "Anno di fondazione" → "Founded"
  "© 2017–2026 Maison 8 Puro" → stays same

distributori.html → distributors.html:
  "— Partnership & Distribuzione" → "— Partnership & Distribution"
  "Porta l'eccellenza di Treviso nel tuo mercato." → "Bring the excellence of Treviso to your market."
  "Maison 8 Puro · Programma distributori · Est. 2017" → "Maison 8 Puro · Distributor Program · Est. 2017"
  "— Il brand in numeri" → "— The brand in numbers"
  "Anno di fondazione" → "Founded"
  "Linee di prodotto" → "Product lines"
  "Principi attivi botanici" → "Active botanical ingredients"
  "— Perché distribuire Maison 8 Puro" → "— Why distribute Maison 8 Puro"
  "Posizionamento premium" → "Premium positioning"
  feat 1 body → "Italian high-end brand with a strong, recognisable visual identity. Positioned above mass-market, with competitive distribution margins."
  "Risultati misurabili" → "Measurable results"
  feat 2 body → "Formulas with certified botanical ingredients, tested for professional efficacy. Customers return because results are visible."
  "Made in Italy" stays
  feat 3 body → "Made in Treviso, in the heart of north-east Italy. Origin is a concrete value on international markets."
  "Brand con storia" → "A brand with heritage"
  feat 4 body → "Founded in 2017 on a clear philosophy: nature, science and rituals. A narrative that sells itself to conscious consumers."
  "— Cosa offriamo al distributore" → "— What we offer distributors"
  "Supporto marketing" → "Marketing support"
  offer 1 body → "POS materials, digital assets, shared social campaigns. We give you everything you need to communicate the brand."
  "Formazione tecnica" → "Technical training"
  offer 2 body → "Product training sessions for your team and your customers. Knowledge that translates into sales."
  "Esclusiva territoriale" → "Territorial exclusivity"
  offer 3 body → "Territories are assigned exclusively. You are the sole point of reference in your market — no internal competition."
  "Partnership diretta" → "Direct partnership"
  offer 4 body → "You work directly with the Maison 8 Puro team. No intermediaries, fast responses, a relationship built over time."
  "— Territori disponibili" → "— Available territories"
  "Stiamo cercando i partner giusti." → "We are looking for the right partners."
  territory body → "We are present in Italy. We are selecting exclusive partners in Europe, the Middle East and Latin America. Territories are assigned one at a time — write to check availability in your area."
  "— Contattaci" → "— Contact us"
  "Inizia la conversazione." → "Start the conversation."
  form placeholders: "Nome e Cognome" → "Full Name", "Azienda / Organizzazione" → "Company / Organisation", "Paese" → "Country", "Canale di distribuzione" → "Distribution channel"
  select options: "Farmacia / Parafarmacia" → "Pharmacy / Parapharmacy", "Salon / Parrucchieri" → "Salon / Hairdressers", "E-commerce / Online" stays, "Retail / GDS" stays, "Altro" → "Other"
  textarea placeholder → "Tell us about your project and target market..."
  "Invia richiesta →" → "Send request →"

index.html → en/index.html:
  <html lang="it"> → <html lang="en">
  <title>Maison 8 Puro</title> → <title>Maison 8 Puro — Italian Haircare</title>
  Nav: Storia → Our Story (href="/en/our-story.html"), B2B → B2B (href="/en/distributors.html")
  Lang button: IT ▾ → EN ▾ ; LANG_URLS = {it: '/index.html', es: '/es/index.html', fr: '/fr/index.html'} + show IT/ES/FR
  "— Capitolo 01" → "— Chapter 01"
  "Haircare ・ Made in Italy ・ Est. 2017" stays (brand claim)
  "discover" → "discover" (stays EN as-is)
  "— 02 / Manifesto" → "— 02 / Manifesto"
  "Il capello è memoria. Ogni formula, cura." → "Hair is memory. Every formula, care."
  "Maison 8 Puro — Filosofia di formulazione" → "Maison 8 Puro — Formulation philosophy"
  "N° 03 — Idratante" → "N° 03 — Moisturising"
  "— 03 / Promessa" → "— 03 / Promise"
  "Purezza. Perfezione. Infinito." stays (universal)
  "— 04 / Botanica" → "— 04 / Botanicals"
  "Una costellazione di materia." → "A constellation of matter."
  "Dodici principi attivi botanici, raccolti ai quattro angoli del mondo. Ogni stella un'origine, ogni connessione una formula." → "Twelve active botanical ingredients, gathered from the four corners of the world. Each star an origin, each connection a formula."
  "Passa sopra le stelle per esplorare" → "Hover over the stars to explore"
  "La collezione" → "The collection"
  line descriptions:
    "Curcuma e Amla per ogni tipo di capello. La base dell'eccellenza." → "Turmeric and Amla for every hair type. The foundation of excellence."
    "Spirulina e Fitokeratine. Per capelli che hanno vissuto troppo." → "Spirulina and Phytokeratins. For hair that has been through too much."
    "Acido Ialuronico e Fieno Greco. Idratazione molecolare." → "Hyaluronic Acid and Fenugreek. Molecular hydration."
    "Argan e Ginseng per il finish. La libertà dello styling pulito." → "Argan and Ginseng for the finish. The freedom of clean styling."
  "— 06 / Il numero" → "— 06 / The number"
  "Otto. L'infinito che respira e rinasce." → "Eight. The infinity that breathes and is reborn."
  eight body → "In Japanese culture, 八 (hachi) is the number of prosperity and continuous rebirth. Its form opens upward, like a fan unfolding to infinity. On its side, it becomes the mathematical symbol of eternity — ∞.\n\nIt is the cycle of hair that dies and is reborn each season. The ritual that repeats, always the same, always different. The promise of Maison 8 Puro."
  "Infinito matematico" → "Mathematical infinity"
  "Il simbolo dell'eternità coricato. Otto cicli che non si fermano mai." → "The symbol of eternity on its side. Eight cycles that never stop."
  "Hachi giapponese" → "Japanese hachi"
  "Il numero della prosperità. La forma che si dispiega verso l'alto." → "The number of prosperity. The form that unfolds upward."
  "Ciclo del capello" → "Hair cycle"
  "Otto fasi della rigenerazione. Ogni formula segue il ritmo naturale." → "Eight phases of regeneration. Each formula follows the natural rhythm."
  kanji labels: "hachi · prosperità" → "hachi · prosperity", "infinito · ciclo" → "infinite · cycle", "otto · rinascita" → "eight · rebirth"
  "Scopri la collezione →" → "Discover the collection →"
  "Area Trade →" → "Trade Area →" (href="/en/distributors.html")
  "© 2026 Maison 8 Puro" stays
```

- [ ] **4.1 — Crea cartella `en/`**
  ```bash
  mkdir -p /Users/irina/Downloads/en
  ```

- [ ] **4.2 — Crea `en/our-story.html`**
  Copia `/Users/irina/Downloads/storia.html`, applica le traduzioni EN dalla tabella sopra, e cambia:
  - `<html lang="it">` → `<html lang="en">`
  - `<title>La nostra storia` → `<title>Our Story`
  - Tutti i testi secondo tabella sopra
  - `var LANG_URLS = {it: '/storia.html', es: '/es/nuestra-historia.html', fr: '/fr/notre-histoire.html'};`
  - Il pulsante lingua mostra `EN ▾` e il dropdown mostra IT / ES / FR
  - Tutti gli `href` interni: `/storia.html` → `/en/our-story.html`, `/distributori.html` → `/en/distributors.html`

- [ ] **4.3 — Crea `en/distributors.html`**
  Copia `/Users/irina/Downloads/distributori.html`, applica le traduzioni EN, e cambia:
  - `<html lang="it">` → `<html lang="en">`
  - `var LANG_URLS = {it: '/distributori.html', es: '/es/distribuidores.html', fr: '/fr/distributeurs.html'};`
  - Pulsante lingua: `EN ▾`, dropdown: IT / ES / FR
  - Tutti gli `href` interni aggiornati a `/en/…`

- [ ] **4.4 — Crea `en/index.html`**
  Copia `/Users/irina/Downloads/index.html`, applica le traduzioni EN dalla tabella sopra, e cambia:
  - `<html lang="it">` → `<html lang="en">`
  - `var LANG_URLS = {it: '/index.html', es: '/es/index.html', fr: '/fr/index.html'};`
  - Pulsante lingua: `EN ▾`, dropdown: IT / ES / FR
  - `href="/storia.html"` → `href="/en/our-story.html"`
  - `href="/distributori.html"` → `href="/en/distributors.html"`
  - `href="/index.html"` (logo) → `href="/en/index.html"`
  - `href="/distributori.html"` (Area Trade) → `href="/en/distributors.html"`

- [ ] **4.5 — Verifica visiva**
  Apri `en/our-story.html`, `en/distributors.html`, `en/index.html` in browser.
  Verifica che tutto il testo sia in inglese e i link nav funzionino.

---

## Task 5 — Traduzioni ES (3 file)

- [ ] **5.1 — Crea cartella `es/`**
  ```bash
  mkdir -p /Users/irina/Downloads/es
  ```

- [ ] **5.2 — Crea `es/nuestra-historia.html`**
  Copia `en/our-story.html` e adatta in spagnolo. Testi chiave:
  ```
  "— Our story" → "— Nuestra historia"
  "A home where passions become rituals." → "Un hogar donde las pasiones se convierten en rituales."
  "Treviso, Italy · Est. 2017" → "Treviso, Italia · Est. 2017"
  "— 01 / Origin" → "— 01 / Origen"
  "Born in Treviso, in 2017." → "Nacida en Treviso, en 2017."
  body → "Maison8Puro nace del encuentro de pasiones e ideas. Un hogar — como sugiere el nombre — donde cada producto es el resultado de una investigación profunda, inspiración en tierras antiguas y respeto por la tradición."
  "Founded" → "Fundación"
  "Product lines" → "Líneas de producto"
  "Active botanical ingredients" → "Principios activos botánicos"
  "— 02 / The pillars" → "— 02 / Los pilares"
  "Ancient Rituals" → "Rituales ancestrales"
  "Nature + Science" → "Naturaleza + Ciencia"
  "For every hair type" → "Para todo tipo de cabello"
  "— 03 / The symbol" → "— 03 / El símbolo"
  "Eight. The infinity that breathes." → "Ocho. El infinito que respira."
  "— 04 / Selected botanicals" → "— 04 / Botánica seleccionada"
  "Discover the collection." → "Descubre la colección."
  "Discover the lines →" → "Descubre las líneas →"
  "Become a distributor" → "Conviértete en distribuidor"
  LANG_URLS = {it: '/storia.html', en: '/en/our-story.html', fr: '/fr/notre-histoire.html'}
  Pulsante: "ES ▾", dropdown: IT / EN / FR
  href interni: /es/nuestra-historia.html, /es/distribuidores.html
  ```

- [ ] **5.3 — Crea `es/distribuidores.html`**
  Copia `en/distributors.html` e adatta in spagnolo:
  ```
  "— Partnership & Distribution" → "— Partnership y Distribución"
  "Bring the excellence of Treviso to your market." → "Lleva la excelencia de Treviso a tu mercado."
  "Distributor Program" → "Programa de distribución"
  "— The brand in numbers" → "— El brand en cifras"
  "Founded" → "Fundación"
  "Product lines" → "Líneas de producto"
  "Active botanical ingredients" → "Principios activos botánicos"
  "— Why distribute Maison 8 Puro" → "— Por qué distribuir Maison 8 Puro"
  "Premium positioning" → "Posicionamiento premium"
  "Measurable results" → "Resultados medibles"
  "A brand with heritage" → "Un brand con historia"
  "— What we offer distributors" → "— Lo que ofrecemos al distribuidor"
  "Marketing support" → "Apoyo de marketing"
  "Technical training" → "Formación técnica"
  "Territorial exclusivity" → "Exclusividad territorial"
  "Direct partnership" → "Partnership directo"
  "— Available territories" → "— Territorios disponibles"
  "We are looking for the right partners." → "Buscamos los socios adecuados."
  territory body → "Estamos presentes en Italia. Estamos seleccionando socios exclusivos en Europa, Oriente Medio y América Latina. Los territorios se asignan de uno en uno — escríbenos para verificar la disponibilidad en tu área."
  "— Contact us" → "— Contacto"
  "Start the conversation." → "Inicia la conversación."
  placeholders: "Full Name" → "Nombre y Apellidos", "Company / Organisation" → "Empresa / Organización", "Country" → "País", "Distribution channel" → "Canal de distribución"
  options: "Pharmacy / Parapharmacy" → "Farmacia / Parafarmacia", "Salon / Hairdressers" → "Salón / Peluquería", "Other" → "Otro"
  textarea → "Cuéntanos tu proyecto y mercado de referencia..."
  "Send request →" → "Enviar solicitud →"
  LANG_URLS = {it: '/distributori.html', en: '/en/distributors.html', fr: '/fr/distributeurs.html'}
  Pulsante: "ES ▾", dropdown: IT / EN / FR
  ```

- [ ] **5.4 — Crea `es/index.html`**
  Copia `en/index.html` e adatta in spagnolo. Testi chiave:
  ```
  <html lang="en"> → <html lang="es">
  <title> → "Maison 8 Puro — Haircare Italiano"
  "— Chapter 01" → "— Capítulo 01"
  "Hair is memory. Every formula, care." → "El cabello es memoria. Cada fórmula, cuidado."
  "Formulation philosophy" → "Filosofía de formulación"
  "N° 03 — Moisturising" → "N° 03 — Hidratante"
  "— 02 / Manifesto" → "— 02 / Manifiesto"
  "— 03 / Promise" → "— 03 / Promesa"
  "— 04 / Botanicals" → "— 04 / Botánica"
  "A constellation of matter." → "Una constelación de materia."
  "Twelve active botanical ingredients…" → "Doce principios activos botánicos, recogidos de los cuatro rincones del mundo. Cada estrella un origen, cada conexión una fórmula."
  "Hover over the stars to explore" → "Pasa el cursor sobre las estrellas para explorar"
  "The collection" → "La colección"
  line 01: "Turmeric and Amla for every hair type. The foundation of excellence." → "Cúrcuma y Amla para todo tipo de cabello. La base de la excelencia."
  line 02: "Spirulina and Phytokeratins. For hair that has been through too much." → "Espirulina y Fitoqueratinas. Para cabellos que han vivido demasiado."
  line 03: "Hyaluronic Acid and Fenugreek. Molecular hydration." → "Ácido Hialurónico y Fenogreco. Hidratación molecular."
  line 04: "Argan and Ginseng for the finish. The freedom of clean styling." → "Argán y Ginseng para el acabado. La libertad del styling limpio."
  "— 06 / The number" → "— 06 / El número"
  "Eight. The infinity that breathes and is reborn." → "Ocho. El infinito que respira y renace."
  eight body → "En la cultura japonesa, 八 (hachi) es el número de la prosperidad y el renacimiento continuo. Su forma se abre hacia arriba, como un abanico que se despliega hasta el infinito. Tumbado, se convierte en el símbolo matemático de la eternidad — ∞.\n\nEs el ciclo del cabello que muere y renace cada temporada. El ritual que se repite, siempre igual, siempre diferente. La promesa de Maison 8 Puro."
  "Mathematical infinity" → "Infinito matemático"
  "The symbol of eternity on its side…" → "El símbolo de la eternidad tumbado. Ocho ciclos que nunca se detienen."
  "Japanese hachi" → "Hachi japonés"
  "The number of prosperity…" → "El número de la prosperidad. La forma que se despliega hacia arriba."
  "Hair cycle" → "Ciclo capilar"
  "Eight phases of regeneration…" → "Ocho fases de regeneración. Cada fórmula sigue el ritmo natural."
  "hachi · prosperity" → "hachi · prosperidad"
  "infinite · cycle" → "infinito · ciclo"
  "eight · rebirth" → "ocho · renacimiento"
  "Discover the collection →" → "Descubre la colección →"
  "Trade Area →" → "Área Trade →" (href="/es/distribuidores.html")
  nav: "Our Story" → "Historia" (href="/es/nuestra-historia.html"), B2B href="/es/distribuidores.html"
  LANG_URLS = {it: '/index.html', en: '/en/index.html', fr: '/fr/index.html'}
  Pulsante: "ES ▾", dropdown: IT / EN / FR
  ```

---

## Task 6 — Traduzioni FR (3 file)

- [ ] **6.1 — Crea cartella `fr/`**
  ```bash
  mkdir -p /Users/irina/Downloads/fr
  ```

- [ ] **6.2 — Crea `fr/notre-histoire.html`**
  Copia `en/our-story.html` e adatta in francese:
  ```
  "— Our story" → "— Notre histoire"
  "A home where passions become rituals." → "Une maison où les passions deviennent des rituels."
  "Treviso, Italy · Est. 2017" → "Treviso, Italie · Est. 2017"
  "— 01 / Origin" → "— 01 / Origine"
  "Born in Treviso, in 2017." → "Née à Treviso, en 2017."
  body → "Maison8Puro est née de la rencontre de passions et d'idées. Une maison — comme le suggère le nom — où chaque produit est le fruit d'une recherche profonde, d'une inspiration puisée dans des terres anciennes et d'un respect pour la tradition."
  "Founded" → "Fondée en"
  "Product lines" → "Lignes de produits"
  "Active botanical ingredients" → "Principes actifs botaniques"
  "— 02 / The pillars" → "— 02 / Les piliers"
  "Ancient Rituals" → "Rituels ancestraux"
  "Nature + Science" → "Nature + Science"
  "For every hair type" → "Pour tous types de cheveux"
  "— 03 / The symbol" → "— 03 / Le symbole"
  "Eight. The infinity that breathes." → "Huit. L'infini qui respire."
  "— 04 / Selected botanicals" → "— 04 / Botanique sélectionnée"
  "Discover the collection." → "Découvrez la collection."
  "Discover the lines →" → "Découvrir les lignes →"
  "Become a distributor" → "Devenir distributeur"
  LANG_URLS = {it: '/storia.html', en: '/en/our-story.html', es: '/es/nuestra-historia.html'}
  Pulsante: "FR ▾", dropdown: IT / EN / ES
  ```

- [ ] **6.3 — Crea `fr/distributeurs.html`**
  Copia `en/distributors.html` e adatta in francese:
  ```
  "— Partnership & Distribution" → "— Partenariat & Distribution"
  "Bring the excellence of Treviso to your market." → "Portez l'excellence de Trévise sur votre marché."
  "Distributor Program" → "Programme distributeurs"
  "— The brand in numbers" → "— Le brand en chiffres"
  "Founded" → "Fondée en"
  "Product lines" → "Lignes de produits"
  "Active botanical ingredients" → "Principes actifs botaniques"
  "— Why distribute Maison 8 Puro" → "— Pourquoi distribuer Maison 8 Puro"
  "Premium positioning" → "Positionnement premium"
  "Measurable results" → "Résultats mesurables"
  "A brand with heritage" → "Une marque avec une histoire"
  "— What we offer distributors" → "— Ce que nous offrons aux distributeurs"
  "Marketing support" → "Soutien marketing"
  "Technical training" → "Formation technique"
  "Territorial exclusivity" → "Exclusivité territoriale"
  "Direct partnership" → "Partenariat direct"
  "— Available territories" → "— Territoires disponibles"
  "We are looking for the right partners." → "Nous recherchons les bons partenaires."
  territory → "Nous sommes présents en Italie. Nous sélectionnons des partenaires exclusifs en Europe, au Moyen-Orient et en Amérique latine. Les territoires sont attribués un par un — écrivez-nous pour vérifier la disponibilité dans votre zone."
  "— Contact us" → "— Nous contacter"
  "Start the conversation." → "Démarrons la conversation."
  placeholders: "Full Name" → "Nom et Prénom", "Company / Organisation" → "Entreprise / Organisation", "Country" → "Pays", "Distribution channel" → "Canal de distribution"
  options: "Pharmacy" → "Pharmacie / Parapharmacie", "Salon" → "Salon / Coiffeur", "Other" → "Autre"
  textarea → "Parlez-nous de votre projet et de votre marché cible..."
  "Send request →" → "Envoyer la demande →"
  LANG_URLS = {it: '/distributori.html', en: '/en/distributors.html', es: '/es/distribuidores.html'}
  Pulsante: "FR ▾", dropdown: IT / EN / ES
  ```

- [ ] **6.4 — Crea `fr/index.html`**
  Copia `en/index.html` e adatta in francese:
  ```
  <html lang="en"> → <html lang="fr">
  <title> → "Maison 8 Puro — Haircare Italien"
  "— Chapter 01" → "— Chapitre 01"
  "Hair is memory. Every formula, care." → "Les cheveux sont mémoire. Chaque formule, soin."
  "Formulation philosophy" → "Philosophie de formulation"
  "N° 03 — Moisturising" → "N° 03 — Hydratante"
  "— 02 / Manifesto" → "— 02 / Manifeste"
  "— 03 / Promise" → "— 03 / Promesse"
  "— 04 / Botanicals" → "— 04 / Botanique"
  "A constellation of matter." → "Une constellation de matière."
  constellation body → "Douze principes actifs botaniques, récoltés aux quatre coins du monde. Chaque étoile une origine, chaque connexion une formule."
  "Hover over the stars to explore" → "Survolez les étoiles pour explorer"
  "The collection" → "La collection"
  line 01: "Curcuma et Amla pour tous types de cheveux. La base de l'excellence."
  line 02: "Spiruline et Phytokératines. Pour les cheveux qui ont trop vécu."
  line 03: "Acide Hyaluronique et Fenugrec. Hydratation moléculaire."
  line 04: "Argan et Ginseng pour le finish. La liberté du styling propre."
  "— 06 / The number" → "— 06 / Le chiffre"
  "Eight. The infinity that breathes and is reborn." → "Huit. L'infini qui respire et renaît."
  eight body → "Dans la culture japonaise, 八 (hachi) est le chiffre de la prospérité et de la renaissance continuelle. Sa forme s'ouvre vers le haut, comme un éventail qui se déploie à l'infini. Couché, il devient le symbole mathématique de l'éternité — ∞.\n\nC'est le cycle des cheveux qui meurent et renaissent chaque saison. Le rituel qui se répète, toujours pareil, toujours différent. La promesse de Maison 8 Puro."
  "Mathematical infinity" → "Infini mathématique"
  "The symbol of eternity on its side…" → "Le symbole de l'éternité couché. Huit cycles qui ne s'arrêtent jamais."
  "Japanese hachi" → "Hachi japonais"
  "The number of prosperity…" → "Le chiffre de la prospérité. La forme qui se déploie vers le haut."
  "Hair cycle" → "Cycle capillaire"
  "Eight phases of regeneration…" → "Huit phases de régénération. Chaque formule suit le rythme naturel."
  "hachi · prosperity" → "hachi · prospérité"
  "infinite · cycle" → "infini · cycle"
  "eight · rebirth" → "huit · renaissance"
  "Discover the collection →" → "Découvrir la collection →"
  "Trade Area →" → "Espace Trade →" (href="/fr/distributeurs.html")
  nav: "Our Story" → "Histoire" (href="/fr/notre-histoire.html"), B2B href="/fr/distributeurs.html"
  LANG_URLS = {it: '/index.html', en: '/en/index.html', es: '/es/index.html'}
  Pulsante: "FR ▾", dropdown: IT / EN / ES
  ```

---

## Task 7 — Deploy su Vercel

**File:** `/tmp/maison8puro-deploy/` (cartella deploy esistente) + `vercel.json`

- [ ] **7.1 — Crea struttura cartelle nella deploy dir**
  ```bash
  mkdir -p /tmp/maison8puro-deploy/en /tmp/maison8puro-deploy/es /tmp/maison8puro-deploy/fr
  ```

- [ ] **7.2 — Copia tutti i file nella deploy dir**
  ```bash
  cp /Users/irina/Downloads/index.html /tmp/maison8puro-deploy/
  cp /Users/irina/Downloads/storia.html /tmp/maison8puro-deploy/
  cp /Users/irina/Downloads/distributori.html /tmp/maison8puro-deploy/
  cp /Users/irina/Downloads/en/index.html /tmp/maison8puro-deploy/en/
  cp /Users/irina/Downloads/en/our-story.html /tmp/maison8puro-deploy/en/
  cp /Users/irina/Downloads/en/distributors.html /tmp/maison8puro-deploy/en/
  cp /Users/irina/Downloads/es/index.html /tmp/maison8puro-deploy/es/
  cp /Users/irina/Downloads/es/nuestra-historia.html /tmp/maison8puro-deploy/es/
  cp /Users/irina/Downloads/es/distribuidores.html /tmp/maison8puro-deploy/es/
  cp /Users/irina/Downloads/fr/index.html /tmp/maison8puro-deploy/fr/
  cp /Users/irina/Downloads/fr/notre-histoire.html /tmp/maison8puro-deploy/fr/
  cp /Users/irina/Downloads/fr/distributeurs.html /tmp/maison8puro-deploy/fr/
  ```

- [ ] **7.3 — Verifica file presenti**
  ```bash
  find /tmp/maison8puro-deploy -name "*.html" | sort
  ```
  Output atteso: 12 file HTML.

- [ ] **7.4 — Deploy**
  ```bash
  cd /tmp/maison8puro-deploy && vercel --prod --yes 2>&1
  ```
  Output atteso: `Aliased: https://maison8puro.vercel.app`

- [ ] **7.5 — Verifica live**
  Controlla questi URL:
  - `https://maison8puro.vercel.app` — homepage IT
  - `https://maison8puro.vercel.app/storia` — storia IT
  - `https://maison8puro.vercel.app/distributori` — B2B IT
  - `https://maison8puro.vercel.app/en/` — homepage EN
  - `https://maison8puro.vercel.app/en/our-story` — storia EN
  - `https://maison8puro.vercel.app/es/` — homepage ES
  - `https://maison8puro.vercel.app/fr/` — homepage FR

- [ ] **7.6 — Commit finale**
  ```bash
  cd /Users/irina/Desktop/ALE/VARIE/CCO/Projects/maison8puro
  git add docs/
  git commit -m "$(cat <<'EOF'
  feat: sito multilingua IT/EN/ES/FR + pagine Storia e Distributori

  Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
  EOF
  )"
  ```
