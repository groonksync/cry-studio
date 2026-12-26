/* ============================================================
   CRY STUDIO — Motores Interactivos 60fps (16 Plantillas)
   Sellos de cera 3D en relieve, portadas fieles, fotografía real,
   partículas canvas de polvo dorado, libro 3D de cuero y plata
   ============================================================ */
(() => {
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function themeStyleVars(tpl) {
    const t = tpl.theme;
    return [
      `--t-bg:${t.bg}`,
      `--t-bg-deep:${t.bgDeep}`,
      `--t-bg-soft:${t.bgSoft}`,
      `--t-surface:${t.surface}`,
      `--t-surface-alt:${t.surfaceAlt}`,
      `--t-accent:${t.accent}`,
      `--t-accent-light:${t.accentLight}`,
      `--t-accent-dark:${t.accentDark}`,
      `--t-ink:${t.ink}`,
      `--t-paper-ink:${t.paperInk || t.ink}`,
      `--t-ink-light:${t.inkLight}`,
      `--t-ink-muted:${t.inkMuted}`,
      `--t-metal:${t.metalGrad}`,
      `--t-script:${t.scriptFont}`,
      `--t-display:${t.displayFont}`,
      `--t-body:${t.bodyFont}`
    ].join(';');
  }

  /* ---------------- SELLOS 3D REALISTAS EN RELIEVE ---------------- */
  let uidCounter = 0;
  function renderSeal3D(tpl, size = 64) {
    const uid = `s${++uidCounter}`;
    const style = tpl.sealStyle || 'gold-coin-xv';
    const s = tpl.sample;
    const initials = s.honoree.includes('&')
      ? s.honoree.split('&').map((p) => p.trim()[0]).join('&')
      : 'XV';

    if (style === 'silver-coin-xv') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id="${uid}g" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="45%" stop-color="#d2d8e2"/>
            <stop offset="82%" stop-color="#8b94a3"/>
            <stop offset="100%" stop-color="#5c6472"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="url(#${uid}g)" stroke="#f8fafc" stroke-width="2"/>
        <circle cx="60" cy="60" r="46" fill="none" stroke="#5b6472" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="60" y="45" text-anchor="middle" fill="#1e293b" font-family="Cinzel, serif" font-size="11" letter-spacing="3">—MIS—</text>
        <text x="60" y="79" text-anchor="middle" fill="#0f172a" font-family="Cormorant Garamond, serif" font-weight="700" font-size="36">XV</text>
      </svg>`;
    }

    if (style === 'gold-coin-xv' || style === 'gold-coin-monogram') {
      const labelTop = style === 'gold-coin-monogram' ? 'BODA' : '—MIS—';
      const labelMain = style === 'gold-coin-monogram' ? initials : 'XV';
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id="${uid}g" cx="34%" cy="26%" r="75%">
            <stop offset="0%" stop-color="#fff6d6"/>
            <stop offset="40%" stop-color="#dfc07c"/>
            <stop offset="78%" stop-color="#a67c37"/>
            <stop offset="100%" stop-color="#6b4b18"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="url(#${uid}g)" stroke="#fbe8b4" stroke-width="2"/>
        <circle cx="60" cy="60" r="46" fill="none" stroke="#6b4b18" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="60" y="44" text-anchor="middle" fill="#3d2808" font-family="Cinzel, serif" font-size="10" letter-spacing="2.5">${esc(labelTop)}</text>
        <text x="60" y="78" text-anchor="middle" fill="#2d1c04" font-family="Cormorant Garamond, serif" font-weight="700" font-size="${labelMain.length > 2 ? '26' : '35'}">${esc(labelMain)}</text>
      </svg>`;
    }

    if (style === 'crimson-wax-monogram') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id="${uid}w" cx="35%" cy="28%" r="74%">
            <stop offset="0%" stop-color="#d43f52"/>
            <stop offset="48%" stop-color="#8f1828"/>
            <stop offset="85%" stop-color="#5c0b16"/>
            <stop offset="100%" stop-color="#3b060d"/>
          </radialGradient>
        </defs>
        <path d="M60 5c15 0 28 4 38 14s17 24 16 41c-1 16-6 30-17 40s-24 15-39 14c-16-1-29-5-39-16S4 73 5 58C6 42 12 28 23 18S45 5 60 5Z" fill="url(#${uid}w)" stroke="#b83244" stroke-width="2"/>
        <circle cx="60" cy="60" r="41" fill="none" stroke="#f6d5d9" stroke-opacity="0.45" stroke-width="2.2"/>
        <text x="60" y="69" text-anchor="middle" fill="#fbe7ea" font-family="Cormorant Garamond, serif" font-weight="700" font-size="27">${esc(initials)}</text>
      </svg>`;
    }

    if (style === 'gold-cross-dove') {
      // Lidia Bautizo: Sello de cera dorado 3D con cruz, paloma y lirios
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id="${uid}b" cx="33%" cy="26%" r="76%">
            <stop offset="0%" stop-color="#fff4cc"/>
            <stop offset="35%" stop-color="#e3c072"/>
            <stop offset="72%" stop-color="#a87e33"/>
            <stop offset="100%" stop-color="#614312"/>
          </radialGradient>
          <radialGradient id="${uid}i" cx="42%" cy="36%" r="65%">
            <stop offset="0%" stop-color="#f7dca0"/>
            <stop offset="65%" stop-color="#b98e3e"/>
            <stop offset="100%" stop-color="#78551a"/>
          </radialGradient>
        </defs>
        <path d="M60 4c16 1 30 5 41 16 10 11 15 25 14 41-1 15-6 29-17 40-11 10-25 15-40 14-15-1-29-6-39-17C8 87 4 73 5 58 6 42 12 27 23 17 34 7 46 3 60 4Z" fill="url(#${uid}b)" stroke="#7a571c" stroke-width="1.5"/>
        <circle cx="60" cy="60" r="43" fill="url(#${uid}i)" stroke="#fff2c6" stroke-opacity="0.7" stroke-width="2.2"/>
        <circle cx="60" cy="60" r="39" fill="none" stroke="#614312" stroke-opacity="0.55" stroke-width="1.2"/>
        <!-- Cruz en relieve -->
        <path d="M56 28v56M43 43h30" stroke="#593c0e" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M55 27v56M42 42h30" stroke="#fff3c4" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Paloma derecha -->
        <path d="M63 55c7-3 13-9 18-17 2 8-1 15-8 20 5 1 9 4 11 8-7 1-13-2-21-11Z" fill="#fff2c4" stroke="#614312" stroke-width="1"/>
        <!-- Lirios izquierda -->
        <path d="M54 84c-8-4-14-12-16-22 6 3 11 9 16 22Zm0 0c-11-1-18-6-22-13 7-1 14 3 22 13Z" fill="#fbe29f" stroke="#614312" stroke-width="1"/>
      </svg>`;
    }

    // Default: Lidia XV (Sello de cera dorado 3D con rama floral en relieve)
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="${uid}f" cx="33%" cy="25%" r="76%">
          <stop offset="0%" stop-color="#fff5cf"/>
          <stop offset="36%" stop-color="#e5c378"/>
          <stop offset="74%" stop-color="#ab8038"/>
          <stop offset="100%" stop-color="#624414"/>
        </radialGradient>
        <radialGradient id="${uid}c" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#f8dfa4"/>
          <stop offset="66%" stop-color="#bc9142"/>
          <stop offset="100%" stop-color="#7a571c"/>
        </radialGradient>
      </defs>
      <path d="M61 4c15 0 29 6 40 16 10 11 15 25 14 40-1 16-6 30-17 40-11 11-25 16-40 15-16-1-29-6-40-17C8 87 4 73 5 58 6 42 12 28 23 17 34 7 46 4 61 4Z" fill="url(#${uid}f)" stroke="#755218" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="43" fill="url(#${uid}c)" stroke="#fff3c9" stroke-opacity="0.72" stroke-width="2.2"/>
      <!-- Rama floral 3D -->
      <path d="M46 86c4-16 12-30 24-44" stroke="#5c3e10" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M45 85c4-16 12-30 24-44" stroke="#fff2c2" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      <circle cx="68" cy="40" r="7" fill="#fff1bf" stroke="#6b4a14" stroke-width="1.1"/>
      <circle cx="56" cy="54" r="6.5" fill="#fbe29c" stroke="#6b4a14" stroke-width="1.1"/>
      <circle cx="69" cy="59" r="5.5" fill="#fbe29c" stroke="#6b4a14" stroke-width="1.1"/>
      <path d="M52 70c-8-2-12-7-12-13 6 1 10 5 12 13Zm8 4c8-1 13-5 15-11-6 0-11 4-15 11Z" fill="#fff1bf" stroke="#6b4a14" stroke-width="1"/>
    </svg>`;
  }

  function botanicalSketchSvg(color = '#ffffff') {
    return `<svg viewBox="0 0 160 160" fill="none" stroke="${color}" stroke-width="1.3">
      <circle cx="110" cy="48" r="24"/><circle cx="110" cy="48" r="14"/><circle cx="110" cy="48" r="6"/>
      <circle cx="72" cy="82" r="18"/><circle cx="72" cy="82" r="9"/>
      <path d="M110 72c-8 22-24 42-48 60M86 44c-16-6-32-4-46 4 10 10 26 12 46-4ZM124 72c10 14 12 30 4 44-12-8-14-24-4-44Z"/>
    </svg>`;
  }

  function silverTiaraSvg(size = 54) {
    return `<svg width="${size}" height="${Math.round(size * 0.56)}" viewBox="0 0 120 68" fill="none" stroke="#dce2ec" stroke-width="1.6">
      <path d="M10 56c32-8 68-8 100 0" stroke-width="2"/>
      <path d="M18 53l10-24 16 16 16-34 16 34 16-16 10 24"/>
      <circle cx="60" cy="9" r="3" fill="#ffffff"/>
      <circle cx="28" cy="27" r="2.2" fill="#ffffff"/>
      <circle cx="92" cy="27" r="2.2" fill="#ffffff"/>
    </svg>`;
  }

  function goldFlower3DSvg() {
    return `<svg viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <radialGradient id="gf3d" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="50%" stop-color="#e5c375"/>
          <stop offset="100%" stop-color="#9b7026"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="19" rx="11" ry="16" fill="url(#gf3d)" stroke="#785315" stroke-width="0.8"/>
      <ellipse cx="60" cy="34" rx="11" ry="16" transform="rotate(72 60 34)" fill="url(#gf3d)" stroke="#785315" stroke-width="0.8"/>
      <ellipse cx="52" cy="57" rx="11" ry="16" transform="rotate(144 52 57)" fill="url(#gf3d)" stroke="#785315" stroke-width="0.8"/>
      <ellipse cx="28" cy="57" rx="11" ry="16" transform="rotate(216 28 57)" fill="url(#gf3d)" stroke="#785315" stroke-width="0.8"/>
      <ellipse cx="20" cy="34" rx="11" ry="16" transform="rotate(288 20 34)" fill="url(#gf3d)" stroke="#785315" stroke-width="0.8"/>
      <circle cx="40" cy="40" r="8" fill="#785315"/>
      <circle cx="40" cy="40" r="5" fill="#fff4c2"/>
    </svg>`;
  }

  function motifSvg(type, color = 'currentColor', size = 40) {
    if (type === 'dove') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"><path d="M12 40c8-2 15-8 20-18 4 10 12 13 22 12-6 5-12 9-22 10-8 1-14 4-20 8 2-4 2-8 0-12Z" fill="${color}" fill-opacity="0.16"/><path d="M32 22c-2-7-7-11-14-12 2 6 6 10 14 12Z" fill="${color}" fill-opacity="0.24"/></svg>`;
    }
    if (type === 'butterfly') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none"><path d="M32 32C22 12 8 14 10 28c1 8 12 12 22 4Z" fill="${color}" fill-opacity="0.58" stroke="${color}"/><path d="M32 32C42 12 56 14 54 28c-1 8-12 12-22 4Z" fill="${color}" fill-opacity="0.58" stroke="${color}"/><path d="M32 32c-10 4-14 14-8 20 5 5 10-6 8-20Zm0 0c10 4 14 14 8 20-5 5-10-6-8-20Z" fill="${color}" fill-opacity="0.4"/><path d="M32 18v26" stroke="#5a3442" stroke-width="1.5"/></svg>`;
    }
    if (type === 'cross') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" stroke="${color}" stroke-width="1.8"><path d="M32 10v44M19 23h26"/></svg>`;
    }
    return silverTiaraSvg(size);
  }

  function cornerDecorSvg(variant) {
    if (variant === 'sky-clouds') {
      return `<svg viewBox="0 0 400 112" preserveAspectRatio="none"><path d="M0 0h400v34c-35 28-72 4-108 18-32 13-62 42-104 20-34-18-62 12-98 18-36 6-62-12-90-4Z" fill="#b7d8fa" opacity="0.9"/><path d="M0 0h400v20c-40 16-90 4-140 22-48 16-96 22-146 6C66 32 34 42 0 34Z" fill="#ffffff" opacity="0.7"/></svg>`;
    }
    if (variant === 'brown-balloons') {
      return `<svg viewBox="0 0 400 112" preserveAspectRatio="none"><circle cx="42" cy="24" r="34" fill="#b59a7a" opacity="0.92"/><circle cx="88" cy="18" r="28" fill="#e7decd" opacity="0.95"/><circle cx="132" cy="10" r="20" fill="#8b6238" opacity="0.85"/><circle cx="358" cy="24" r="34" fill="#c9b69c" opacity="0.92"/><circle cx="312" cy="16" r="26" fill="#e7decd" opacity="0.95"/></svg>`;
    }
    if (variant === 'peach-roses') {
      return `<svg viewBox="0 0 400 112" preserveAspectRatio="none"><circle cx="28" cy="22" r="36" fill="#f3c5a6" opacity="0.84"/><circle cx="72" cy="12" r="28" fill="#fae2cf" opacity="0.9"/><circle cx="372" cy="22" r="36" fill="#f3c5a6" opacity="0.84"/><circle cx="328" cy="12" r="28" fill="#fae2cf" opacity="0.9"/></svg>`;
    }
    if (variant === 'pink-butterflies') {
      return `<svg viewBox="0 0 400 112" preserveAspectRatio="none"><circle cx="26" cy="22" r="38" fill="#f2b8cb" opacity="0.82"/><circle cx="74" cy="10" r="28" fill="#fae0ea" opacity="0.9"/><circle cx="374" cy="22" r="38" fill="#f2b8cb" opacity="0.82"/><circle cx="326" cy="10" r="28" fill="#fae0ea" opacity="0.9"/></svg>`;
    }
    return `<svg viewBox="0 0 400 112" preserveAspectRatio="none"><circle cx="28" cy="22" r="38" fill="#c7a5e8" opacity="0.8"/><circle cx="78" cy="12" r="28" fill="#e6d6f6" opacity="0.9"/><circle cx="372" cy="22" r="38" fill="#c7a5e8" opacity="0.8"/><circle cx="322" cy="12" r="28" fill="#e6d6f6" opacity="0.9"/></svg>`;
  }

  function qrMatrixSvg(seed = 6) {
    let rects = '';
    for (let y = 0; y < 11; y++) {
      for (let x = 0; x < 11; x++) {
        const corner = (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7);
        if (corner || ((x * 7 + y * 13 + seed * 3) % 3 === 0)) {
          rects += `<rect x="${x * 10 + 10}" y="${y * 10 + 10}" width="8" height="8" rx="1.4" fill="#2d261a"/>`;
        }
      }
    }
    return `<svg width="128" height="128" viewBox="0 0 130 130" aria-label="Código QR de acceso">${rects}</svg>`;
  }

  function clockSvg() {
    return `<svg width="108" height="108" viewBox="0 0 120 120" aria-label="Reloj de la torre">
      <circle cx="60" cy="60" r="52" fill="rgba(3,19,62,0.72)" stroke="#cad0d7" stroke-width="2.2"/>
      <circle cx="60" cy="60" r="45" fill="none" stroke="rgba(202,208,215,0.45)" stroke-dasharray="2 6"/>
      <text x="60" y="23" text-anchor="middle" fill="#cad0d7" font-family="Spectral SC, serif" font-size="11">XII</text>
      <text x="98" y="64" text-anchor="middle" fill="#cad0d7" font-family="Spectral SC, serif" font-size="11">III</text>
      <text x="60" y="104" text-anchor="middle" fill="#cad0d7" font-family="Spectral SC, serif" font-size="11">VI</text>
      <text x="22" y="64" text-anchor="middle" fill="#cad0d7" font-family="Spectral SC, serif" font-size="11">IX</text>
      <line id="clockH" x1="60" y1="60" x2="60" y2="36" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line id="clockM" x1="60" y1="60" x2="82" y2="60" stroke="#cad0d7" stroke-width="2" stroke-linecap="round"/>
      <line id="clockS" x1="60" y1="60" x2="60" y2="24" stroke="#f5f5f5" stroke-width="1" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="3.5" fill="#ffffff"/>
    </svg>`;
  }

  /* ============================================================
     PORTADAS MINI DE ALTA FIDELIDAD (HERO CARRUSEL + CATÁLOGO)
     ============================================================ */
  function renderMiniScreen(tpl) {
    if (tpl.coverImg) {
      return `
        <div class="mini-tpl mini-live-cover" style="background:${tpl.theme.bgDeep || '#0a0a0c'}">
          <img class="mini-live-cover__img" src="${esc(tpl.coverImg)}" alt="${esc(tpl.name)}" loading="eager" decoding="async" />
        </div>
      `;
    }
    const vars = themeStyleVars(tpl);
    const lightCls = tpl.theme.isLight ? ' is-light' : '';
    const s = tpl.sample;

    // 1. LIBRO 3D DE CUERO Y PLATA (Estela XV)
    if (tpl.engine === 'libro-3d') {
      return `
        <div class="mini-tpl mini-book" style="${vars}">
          <span class="mini-book__spine-Mark" style="top:14%"></span>
          <span class="mini-book__spine-Mark" style="bottom:14%"></span>
          <div class="mini-book__filigree"></div>
          <div class="mini-tpl__es-pill"><b>ES</b><span>EN</span></div>

          <div class="mini-tpl__top" style="margin-top:8px">
            ${silverTiaraSvg(46)}
            <div style="font-style:italic;font-size:9px;opacity:0.92;margin-top:3px">${esc(s.envelopeNoteEs)}</div>
            <div class="mini-tpl__script" style="font-size:2.1rem">${esc(s.honoree)}</div>
            <div class="mini-tpl__date">— ${esc(s.dateShort)} —</div>
          </div>

          <div class="mini-book__band">
            <div class="mini-tpl__seal-wrap" style="width:54px;height:54px">${renderSeal3D(tpl, 54)}</div>
          </div>

          <div class="mini-tpl__foot" style="margin-bottom:2px">
            <span class="mini-book__cta-pill">${esc(s.envelopePromptEs)}</span>
          </div>
          <div class="mini-book__ribbon-tail"></div>
        </div>`;
    }

    // 2. SOBRE ART DECO PARTIDO VERTICAL (Esmeralda XV & Bodas)
    if (tpl.engine === 'sobre-split') {
      return `
        <div class="mini-tpl${lightCls}" style="${vars}">
          <div class="mini-tpl__lattice"></div>
          <div class="mini-tpl__es-pill"><b>ES</b><span>EN</span></div>
          <div style="position:absolute;top:0;left:0;right:0;height:58%;background:linear-gradient(175deg,var(--t-bg-soft),var(--t-bg));clip-path:polygon(0 0,100% 0,100% 66%,50% 100%,0 66%);z-index:1"></div>
          <svg class="mini-tpl__vlines" viewBox="0 0 240 380" preserveAspectRatio="none" style="z-index:2">
            <path d="M0 146 L120 220 L240 146" fill="none" stroke="${tpl.theme.accent}" stroke-width="1.6"/>
          </svg>

          <div class="mini-tpl__top" style="margin-top:10px">
            <div class="mini-tpl__eyebrow">${esc(s.eventTagEs)}</div>
            <div class="mini-tpl__script">${esc(s.honoree)}</div>
            <div class="mini-tpl__date">— ${esc(s.dateShort)} —</div>
          </div>

          <div class="mini-tpl__mid" style="margin-top:8px">
            <div class="mini-tpl__seal-wrap">${renderSeal3D(tpl, 58)}</div>
            <div class="mini-tpl__foot-tag" style="color:var(--t-accent);margin-top:4px">${esc(s.envelopePromptEs)}</div>
          </div>

          <div class="mini-tpl__foot"><span style="height:6px"></span></div>
        </div>`;
    }

    // 3. SOBRE VINTAGE CON LISTÓN Y FLORES/NUBES/GLOBOS
    if (tpl.engine === 'sobre-vintage') {
      return `
        <div class="mini-tpl${lightCls}" style="${vars};justify-content:center;gap:10px">
          <div class="mini-tpl__corner mini-tpl__corner--tl">${cornerDecorSvg(tpl.theme.decorVariant)}</div>
          <div class="mini-tpl__corner mini-tpl__corner--br">${cornerDecorSvg(tpl.theme.decorVariant)}</div>
          ${tpl.theme.decorVariant === 'pink-butterflies' ? `<div class="mini-tpl__bf" style="top:17%;right:13%">${motifSvg('butterfly', '#d97fa0', 22)}</div>` : ''}
          <div class="mini-tpl__eyebrow">${esc(s.eventTagEs)}</div>
          <div class="mini-tpl__script">${esc(s.honoree)}</div>
          <div style="padding:7px 14px;border-radius:7px;background:var(--t-surface);border:1.5px solid var(--t-accent);box-shadow:0 8px 18px rgba(0,0,0,0.08);font-family:var(--t-script);font-size:1.02rem;z-index:3">
            Abrir Invitación
          </div>
          <div class="mini-tpl__date">${esc(s.dateShort)}</div>
        </div>`;
    }

    // 4. SOBRE PARTIDO HORIZONTAL PERLA (Esmeralda Bautizo & Alison Boda)
    if (tpl.engine === 'glass-qr') {
      return `
        <div class="mini-tpl is-light" style="${vars}">
          <div style="position:absolute;inset:0;background:linear-gradient(180deg,#fff9ea 49.5%,#2d261a 50%,#efe0bc 50.5%)"></div>
          <div class="mini-tpl__top" style="margin-top:16px">
            <div class="mini-tpl__eyebrow">${esc(s.eventTagEs)}</div>
          </div>
          <div class="mini-tpl__mid">
            <div style="width:52px;height:52px;border-radius:999px;background:linear-gradient(135deg,#fffdf5,#e8d4a2);border:1.5px solid #B78946;box-shadow:0 8px 18px rgba(0,0,0,0.16);display:flex;align-items:center;justify-content:center;font-family:var(--t-display);font-size:7.5px;font-weight:700;letter-spacing:0.12em;color:#2d261a">ABRIR</div>
          </div>
          <div class="mini-tpl__foot" style="margin-bottom:10px">
            <div class="mini-tpl__script" style="font-size:1.5rem">${esc(s.honoree)}</div>
            <div class="mini-tpl__date">${esc(s.dateShort)}</div>
          </div>
        </div>`;
    }

    // 5. SOBRE EDITORIAL CON SELLO DE CERA 3D (Lidia XV, Lidia Bautizo, Lidia Boda, Melissa)
    const sketchColor = tpl.theme.isLight ? '#8b6b3c' : '#f3dab0';
    const topLabel = tpl.category === 'xv' ? s.eventTitleEs : s.envelopeNoteEs;
    const subScript = s.envelopeSubScriptEs || s.envelopeNoteEs;
    return `
      <div class="mini-tpl${lightCls}" style="${vars}">
        <div class="mini-tpl__es-pill"><b>ES</b><span>EN</span></div>
        <div class="mini-tpl__vflap"></div>
        <svg class="mini-tpl__vlines" viewBox="0 0 240 380" preserveAspectRatio="none">
          <path d="M0 0 L120 206 L240 0 M0 380 L102 195 M240 380 L138 195" stroke="${sketchColor}" stroke-opacity="0.16" stroke-width="1" fill="none"/>
        </svg>
        <div class="mini-tpl__botanical mini-tpl__botanical--tr">${botanicalSketchSvg(sketchColor)}</div>
        <div class="mini-tpl__botanical mini-tpl__botanical--bl">${botanicalSketchSvg(sketchColor)}</div>

        <div class="mini-tpl__top" style="margin-top:8px">
          <div class="mini-tpl__eyebrow">${esc(topLabel)}</div>
          <div class="mini-tpl__script">${esc(s.honoree)}</div>
          <div class="mini-tpl__date">${esc(s.dateDisplay)}</div>
        </div>

        <div class="mini-tpl__mid">
          <div class="mini-tpl__seal-wrap">${renderSeal3D(tpl, 66)}</div>
          <div class="mini-tpl__foot-tag">${esc(s.envelopePromptEs)}</div>
          <div class="mini-tpl__sub-script">${esc(subScript)}</div>
        </div>

        <div class="mini-tpl__foot">
          <span class="mini-tpl__foot-tag">${esc(s.envelopeFooterEs || 'UNA INVITACIÓN PARA TI')}</span>
        </div>
      </div>`;
  }

  /* ---------------- MÚSICA SUAVE WEB AUDIO API ---------------- */
  function createMusicBox() {
    let ctx = null;
    let timer = null;
    let playing = false;
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
    let step = 0;
    return {
      start() {
        if (playing) return;
        try {
          ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
          if (ctx.state === 'suspended') ctx.resume();
          playing = true;
          timer = setInterval(() => {
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = notes[step % notes.length];
            step++;
            gain.gain.setValueAtTime(0.0001, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.15);
            osc.connect(gain).connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 1.2);
          }, 950);
        } catch {}
      },
      stop() {
        playing = false;
        if (timer) clearInterval(timer);
        timer = null;
      },
      isPlaying() { return playing; }
    };
  }

  /* ---------------- POLVO DORADO EN CANVAS (ESMERALDA) ---------------- */
  function mountGoldDustCanvas(host) {
    const canvas = document.createElement('canvas');
    canvas.className = 'live-dust-canvas';
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let raf = 0;
    const resize = () => {
      canvas.width = host.clientWidth || 430;
      canvas.height = host.clientHeight || 860;
    };
    resize();
    const particles = Array.from({ length: 26 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vy: -(Math.random() * 0.35 + 0.12),
      vx: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.7 + 0.2
    }));
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 218, 176, ${p.a})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }

  function downloadIcs(tpl) {
    const s = tpl.sample;
    const dt = s.isoDate.replace(/[-:]/g, '').slice(0, 15);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//CRY Studio//Invitaciones Digitales//ES',
      'BEGIN:VEVENT',
      `SUMMARY:${s.eventTitleEs} — ${s.fullName}`,
      `DTSTART:${dt}`,
      `LOCATION:${s.reception.place}, ${s.reception.address}`,
      `DESCRIPTION:${s.quoteEs}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${tpl.id}.ics`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function updateCountdowns(root) {
    root.querySelectorAll('.js-countdown').forEach((el) => {
      const target = new Date(el.dataset.iso).getTime();
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const sec = Math.floor((diff % 60000) / 1000);
      el.innerHTML = `
        <div class="tpl-cd-box"><strong>${String(d).padStart(2, '0')}</strong><span>Días</span></div>
        <div class="tpl-cd-box"><strong>${String(h).padStart(2, '0')}</strong><span>Horas</span></div>
        <div class="tpl-cd-box"><strong>${String(m).padStart(2, '0')}</strong><span>Min</span></div>
        <div class="tpl-cd-box"><strong>${String(sec).padStart(2, '0')}</strong><span>Seg</span></div>`;
    });
  }

  function bindCommonActions(root, tpl) {
    root.querySelectorAll('.js-ics').forEach((btn) => { btn.onclick = () => downloadIcs(tpl); });
    root.querySelectorAll('.js-copy').forEach((btn) => {
      btn.onclick = async () => {
        try { await navigator.clipboard.writeText(btn.dataset.copy); } catch {}
        const prev = btn.textContent;
        btn.textContent = '✓ Copiado';
        setTimeout(() => { btn.textContent = prev; }, 1800);
      };
    });
    root.querySelectorAll('.js-rsvp-opt').forEach((btn) => {
      btn.onclick = () => {
        btn.parentElement.querySelectorAll('.js-rsvp-opt').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
      };
    });
    root.querySelectorAll('.js-rsvp-confirm').forEach((btn) => {
      btn.onclick = () => { btn.textContent = '✓ Confirmado (Demo)'; };
    });
    root.querySelectorAll('.js-lightbox').forEach((btn) => {
      btn.onclick = () => {
        const box = document.createElement('div');
        box.className = 'tpl-lightbox';
        box.style.cssText = themeStyleVars(tpl);
        const imgSrc = btn.dataset.img || tpl.photos.hero;
        box.innerHTML = `
          <div class="tpl-lightbox__frame">
            <img src="${esc(imgSrc)}" alt="${esc(btn.dataset.cap || '')}" />
            <div class="tpl-gallery-tile__cap" style="font-size:13px;padding:28px 12px 14px">${esc(btn.dataset.cap || '')}</div>
          </div>
          <span style="font-size:11px;opacity:.75;margin-top:12px">Toca en cualquier lugar para cerrar</span>`;
        box.addEventListener('click', () => box.remove());
        document.body.appendChild(box);
      };
    });
  }

  /* ============================================================
     MOTOR LIBRO 3D DE CUERO AZUL Y PLATA (MODELO ESTELA XV)
     ============================================================ */
  function buildBook3DDemo(container, tpl, opts, music) {
    const s = tpl.sample;
    const p = tpl.photos;
    const pages = [
      `<span class="tpl-eyebrow">— ${esc(s.eventTitleEs)} —</span>
       <div class="book-cathedral-window">
         <div class="book-cathedral-window__inner">
           <img src="${esc(p.hero)}" alt="${esc(s.honoree)}" />
         </div>
       </div>
       <div class="tpl-hero-name" style="font-size:2.85rem;margin:2px 0">${esc(s.honoree)}</div>
       <div style="font-style:italic;font-size:12px;opacity:.85">— ${esc(s.dayName)} —</div>
       <div style="font-family:var(--t-display);font-size:1.9rem;line-height:1.05">${esc(s.dayNum)}</div>
       <div style="font-family:var(--t-display);font-size:10px;letter-spacing:0.22em;opacity:.8">${esc(s.monthShort)} • ${esc(s.yearNum)}</div>
       <p style="font-style:italic;font-size:11.5px;opacity:.86;margin-top:8px">A ti, que tienes este libro en las manos<br/>${esc(s.eventTagEs)}</p>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO I · EL SUEÑO" data-en="CHAPTER I · THE DREAM">CAPÍTULO I · EL SUEÑO</span>
       ${silverTiaraSvg(56)}
       <p class="tpl-quote" style="margin-top:14px" data-es="${esc(s.quoteEs)}" data-en="${esc(s.quoteEn)}">“${esc(s.quoteEs)}”</p>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO II · MIS GUARDIANES" data-en="CHAPTER II · MY GUARDIANS">CAPÍTULO II · MIS GUARDIANES</span>
       <div class="tpl-card" style="width:100%"><strong style="font-family:var(--t-display);font-size:11px;letter-spacing:0.16em">MIS PADRES</strong><p style="margin-top:6px;font-size:14px">${esc(s.parents[0])}<br/>&amp;<br/>${esc(s.parents[1])}</p></div>
       <div class="tpl-card" style="width:100%"><strong style="font-family:var(--t-display);font-size:11px;letter-spacing:0.16em">MIS PADRINOS</strong><p style="margin-top:6px;font-size:14px">${esc(s.godparents[0])}<br/>&amp;<br/>${esc(s.godparents[1])}</p></div>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO III · EL RELOJ DE LA TORRE" data-en="CHAPTER III · THE TOWER CLOCK">CAPÍTULO III · EL RELOJ DE LA TORRE</span>
       ${clockSvg()}
       <div class="tpl-countdown js-countdown" data-iso="${s.isoDate}" style="max-width:260px"></div>
       <button type="button" class="tpl-action-btn js-ics">Agendar fecha (.ics)</button>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO IV · DAR GRACIAS" data-en="CHAPTER IV · GIVE THANKS">CAPÍTULO IV · DAR GRACIAS</span>
       <div class="tpl-card" style="width:100%">
         <img class="tpl-venue-img" src="${esc(p.ceremony)}" alt="${esc(s.ceremony.place)}" loading="lazy"/>
         <h4 style="font-family:var(--t-display);font-size:15px">${esc(s.ceremony.place)}</h4>
         <p style="font-size:12.5px;opacity:.82;margin-top:4px">${s.ceremony.time} · ${esc(s.ceremony.address)}</p>
         <a class="tpl-action-btn" href="https://maps.google.com/?q=${encodeURIComponent(s.ceremony.address)}" target="_blank" rel="noopener noreferrer">Ir al mapa</a>
       </div>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO V · AL CASTILLO" data-en="CHAPTER V · TO THE CASTLE">CAPÍTULO V · AL CASTILLO</span>
       <div class="tpl-card" style="width:100%">
         <img class="tpl-venue-img" src="${esc(p.reception)}" alt="${esc(s.reception.place)}" loading="lazy"/>
         <h4 style="font-family:var(--t-display);font-size:15px">${esc(s.reception.place)}</h4>
         <p style="font-size:12.5px;opacity:.82;margin-top:4px">${s.reception.time} · ${esc(s.reception.address)}</p>
         <a class="tpl-action-btn" href="https://maps.google.com/?q=${encodeURIComponent(s.reception.address)}" target="_blank" rel="noopener noreferrer">Ir al mapa</a>
       </div>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO VI · GALERÍA DE RETRATOS" data-en="CHAPTER VI · PORTRAIT GALLERY">CAPÍTULO VI · GALERÍA DE RETRATOS</span>
       <div class="tpl-gallery-grid" style="width:100%">
         ${s.galleryCaptions.map((c, i) => `
           <button type="button" class="tpl-gallery-tile js-lightbox" data-cap="${esc(c)}" data-img="${esc(p.gallery[i % p.gallery.length])}" style="aspect-ratio:1/1">
             <img src="${esc(p.gallery[i % p.gallery.length])}" alt="${esc(c)}" loading="lazy"/>
             <span class="tpl-gallery-tile__cap">${esc(c)}</span>
           </button>`).join('')}
       </div>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO VII · EL ORDEN DE LA NOCHE" data-en="CHAPTER VII · ORDER OF THE NIGHT">CAPÍTULO VII · EL ORDEN DE LA NOCHE</span>
       <div class="tpl-timeline" style="width:100%">
         ${s.itinerary.map((it, idx) => `<div class="tpl-tl-item is-quill" style="animation-delay:${idx * 170}ms"><span class="tpl-tl-time">${it.time}</span><span data-es="${esc(it.labelEs)}" data-en="${esc(it.labelEn)}">${esc(it.labelEs)}</span></div>`).join('')}
       </div>`,

      `<span class="tpl-eyebrow" data-es="CAPÍTULO VIII · DECRETO REAL" data-en="CHAPTER VIII · ROYAL DECREE">CAPÍTULO VIII · DECRETO REAL</span>
       <p style="font-size:13.5px;margin-bottom:8px">${esc(s.dressCodeEs)}</p>
       <p style="font-size:12.5px;opacity:.8;margin-bottom:12px">${esc(s.infoEs)}</p>
       <div class="tpl-card" style="width:100%"><strong style="font-size:11px">OBSEQUIOS · TRANSFERENCIA</strong><p style="font-size:12px;margin-top:4px">${esc(s.bank)}</p><button type="button" class="tpl-action-btn is-breathe js-copy" data-copy="${esc(s.bank)}">Copiar cuenta</button></div>`,

      `<span class="tpl-eyebrow" data-es="EPÍLOGO · ¿CUENTO CONTIGO?" data-en="EPILOGUE · WILL YOU JOIN ME?">EPÍLOGO · ¿CUENTO CONTIGO?</span>
       <div class="tpl-hero-name" style="font-size:2.5rem">${esc(s.honoree)}</div>
       <div class="tpl-rsvp-box" style="width:100%">
         <p style="font-size:12px;opacity:.85">Invitación para <strong>${esc(s.guestName)}</strong></p>
         <p style="font-family:var(--t-display);font-size:11px;margin:4px 0">PASE PARA ${s.passes} PERSONAS</p>
         <div class="tpl-radio-row"><button type="button" class="tpl-radio-pill is-selected js-rsvp-opt">Asistiré</button><button type="button" class="tpl-radio-pill js-rsvp-opt">No asistiré</button></div>
         <button type="button" class="tpl-action-btn js-rsvp-confirm">Confirmar asistencia</button>
       </div>`
    ];

    container.innerHTML = `
      <div class="live-inv" style="${themeStyleVars(tpl)}">
        <div class="book-scene">
          <div class="book-shell" id="bookShell">
            <button type="button" class="book-cover-3d" id="bookCover3d" aria-label="Abrir libro de la invitación">
              <div class="mini-book__filigree" style="inset:14px 14px 14px 16px"></div>
              <div style="position:relative;z-index:2;margin-top:8px">
                ${silverTiaraSvg(64)}
                <p style="font-style:italic;font-size:13px;margin-top:6px">${esc(s.envelopeNoteEs)}</p>
                <div class="tpl-hero-name" style="font-size:3.5rem">${esc(s.honoree)}</div>
                <div style="font-family:var(--t-display);font-size:11px;letter-spacing:0.24em;opacity:.88">— ${esc(s.dateShort)} —</div>
              </div>

              <div class="mini-book__band" style="height:36px;width:calc(100% + 48px);margin:0 -24px">
                <div style="width:86px;height:86px">${renderSeal3D(tpl, 86)}</div>
              </div>

              <div style="position:relative;z-index:2">
                <div style="font-size:16px;animation:tplHandTap 1.6s ease-in-out infinite;margin-bottom:4px">👆</div>
                <span class="mini-book__cta-pill" style="font-size:9.5px;padding:8px 18px">${esc(s.envelopePromptEs)}</span>
              </div>
            </button>

            <div class="book-spread" id="bookSpread"></div>
            <div class="book-bookmark" aria-hidden="true"></div>
          </div>

          <div class="book-controls" id="bookControls" hidden>
            <button type="button" id="bkPrev">←</button>
            <span id="bkCounter">1 / ${pages.length}</span>
            <button type="button" id="bkAuto">▶ Auto</button>
            <button type="button" id="bkNext">→</button>
            <button type="button" id="bkMusic">♪ Audio</button>
          </div>
        </div>
      </div>`;

    const shell = container.querySelector('#bookShell');
    const cover = container.querySelector('#bookCover3d');
    const spread = container.querySelector('#bookSpread');
    const controls = container.querySelector('#bookControls');
    const bkCounter = container.querySelector('#bkCounter');
    const bkAuto = container.querySelector('#bkAuto');
    const bkMusic = container.querySelector('#bkMusic');

    let idx = 0;
    let autoTimer = null;
    const isDouble = () => container.clientWidth > 760;

    // En modo escritorio, página 0 muestra la contraportada izquierda "EL LIBRO DE mis XV" + Portada derecha (igual al original!)
    const insideCoverLeft = `
      <div style="opacity:.9">
        ${silverTiaraSvg(62)}
        <div style="font-family:var(--t-display);font-size:11px;letter-spacing:0.26em;margin-top:14px">EL LIBRO DE</div>
        <div style="font-style:italic;font-family:'Cormorant Garamond',serif;font-size:2.3rem;margin-top:2px">mis XV</div>
      </div>`;

    function drawPages() {
      const dbl = isDouble();
      shell.classList.toggle('is-double', dbl);
      if (dbl) {
        if (idx === 0) {
          spread.innerHTML = `<div class="book-page">${insideCoverLeft}</div><div class="book-page">${pages[0]}</div>`;
          bkCounter.textContent = `1 / ${pages.length}`;
        } else {
          const rightIdx = idx + 1 < pages.length ? idx + 1 : null;
          spread.innerHTML = `<div class="book-page">${pages[idx]}</div><div class="book-page">${rightIdx ? pages[rightIdx] : `<p class="tpl-quote">${esc(s.closingEs)}</p>`}</div>`;
          bkCounter.textContent = rightIdx ? `${idx + 1}–${rightIdx + 1} / ${pages.length}` : `${idx + 1} / ${pages.length}`;
        }
      } else {
        spread.innerHTML = `<div class="book-page">${pages[idx]}</div>`;
        bkCounter.textContent = `${idx + 1} / ${pages.length}`;
      }
      bindCommonActions(spread, tpl);
      updateCountdowns(spread);
    }

    drawPages();

    const clockTick = setInterval(() => {
      const now = new Date();
      const ch = spread.querySelector('#clockH');
      const cm = spread.querySelector('#clockM');
      const cs = spread.querySelector('#clockS');
      if (ch) ch.setAttribute('transform', `rotate(${(now.getHours() % 12) * 30 + now.getMinutes() * 0.5} 60 60)`);
      if (cm) cm.setAttribute('transform', `rotate(${now.getMinutes() * 6} 60 60)`);
      if (cs) cs.setAttribute('transform', `rotate(${now.getSeconds() * 6} 60 60)`);
    }, 1000);

    cover.addEventListener('click', () => {
      cover.classList.add('is-open');
      controls.hidden = false;
      music.start();
      bkMusic.textContent = '⏸ Audio';
    });

    const stepForward = () => {
      if (isDouble()) {
        if (idx === 0) idx = 1;
        else idx = idx + 2 < pages.length ? idx + 2 : 0;
      } else {
        idx = (idx + 1) % pages.length;
      }
      drawPages();
    };

    const stepBackward = () => {
      if (isDouble()) {
        if (idx <= 1) idx = 0;
        else idx = Math.max(1, idx - 2);
      } else {
        idx = (idx - 1 + pages.length) % pages.length;
      }
      drawPages();
    };

    container.querySelector('#bkPrev').addEventListener('click', stepBackward);
    container.querySelector('#bkNext').addEventListener('click', stepForward);

    bkAuto.addEventListener('click', () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
        bkAuto.textContent = '▶ Auto';
      } else {
        bkAuto.textContent = '⏸ Pausa';
        autoTimer = setInterval(stepForward, 4400);
      }
    });

    bkMusic.addEventListener('click', () => {
      if (music.isPlaying()) { music.stop(); bkMusic.textContent = '♪ Audio'; }
      else { music.start(); bkMusic.textContent = '⏸ Audio'; }
    });

    const onResize = () => drawPages();
    window.addEventListener('resize', onResize);
    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => drawPages());
      ro.observe(container);
    }

    return () => {
      clearInterval(clockTick);
      if (autoTimer) clearInterval(autoTimer);
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
      music.stop();
    };
  }

  /* ============================================================
     MONTAR DEMO COMPLETA EN VIVO (EDITORIAL, SPLIT, VINTAGE, QR)
     ============================================================ */
  function mountLiveDemo(container, tpl, opts = {}) {
    const music = createMusicBox();
    if (tpl.engine === 'libro-3d') {
      return buildBook3DDemo(container, tpl, opts, music);
    }

    const s = tpl.sample;
    const p = tpl.photos;
    const isLight = Boolean(tpl.theme.isLight);
    const isFluid = tpl.engine === 'sobre-vintage';
    const isPearl = tpl.engine === 'glass-qr';
    const isSplit = tpl.engine === 'sobre-split';
    const isEditorial = tpl.engine === 'editorial-sello';
    const sketchColor = isLight ? '#8b6b3c' : '#f3dab0';

    // 1. PORTADA DE APERTURA
    let coverHtml = '';
    if (isSplit) {
      coverHtml = `
        <div class="live-cover cov-split" id="liveCover">
          <div class="mini-tpl__lattice"></div>
          <div class="cov-split__top"></div>
          <div class="cov-split__bottom"></div>
          <svg class="cov-split__filo" viewBox="0 0 430 860" preserveAspectRatio="none">
            <path d="M0 350 L215 516 L430 350" fill="none" stroke="${tpl.theme.accent}" stroke-width="2.2"/>
          </svg>
          <div style="position:relative;z-index:6;margin-top:20px">
            <span class="tpl-eyebrow">${esc(s.eventTagEs)}</span>
            <div class="tpl-hero-name" style="font-size:3.6rem">${esc(s.honoree)}</div>
            <div style="font-family:var(--t-display);font-size:11.5px;letter-spacing:0.24em;opacity:.88">— ${esc(s.dateShort)} —</div>
          </div>
          <div style="position:relative;z-index:6;display:flex;flex-direction:column;align-items:center;margin-bottom:80px">
            <button type="button" class="cov-seal-3d-btn" id="openCoverBtn" aria-label="Abrir invitación">${renderSeal3D(tpl, 108)}</button>
            <span style="font-family:var(--t-display);font-size:10px;letter-spacing:0.22em;color:var(--t-accent);margin-top:8px">${esc(s.envelopePromptEs)}</span>
          </div>
        </div>`;
    } else if (isFluid) {
      coverHtml = `
        <div class="live-cover cov-vintage" id="liveCover">
          <div class="cov-vintage__door cov-vintage__door--l"></div>
          <div class="cov-vintage__door cov-vintage__door--r"></div>
          <div class="cov-vintage__band">
            <span class="tpl-eyebrow" style="color:var(--t-ink)">${esc(s.eventTagEs)}</span>
            <button type="button" class="cov-vintage__plaque" id="openCoverBtn">${esc(s.envelopePromptEs)}</button>
            <span style="font-family:var(--t-display);font-size:11px;letter-spacing:0.16em;color:var(--t-ink)">${esc(s.honoree)} · ${esc(s.dateShort)}</span>
          </div>
        </div>`;
    } else if (isPearl) {
      coverHtml = `
        <div class="live-cover cov-pearl" id="liveCover">
          <div class="cov-pearl__half cov-pearl__half--t"></div>
          <div class="cov-pearl__half cov-pearl__half--b"></div>
          <div style="position:relative;z-index:6;display:flex;flex-direction:column;align-items:center;gap:12px;color:#2d261a">
            <span class="tpl-eyebrow">${esc(s.eventTagEs)}</span>
            <div style="font-family:var(--t-script);font-size:3.2rem;color:#B78946">${esc(s.honoree)}</div>
            <button type="button" id="openCoverBtn" style="width:94px;height:94px;border-radius:999px;background:linear-gradient(135deg,#fffdf6,#e6d09c);border:2px solid #B78946;box-shadow:0 14px 30px rgba(0,0,0,0.18);font-family:var(--t-display);font-size:10px;font-weight:700;letter-spacing:0.14em;color:#2d261a;cursor:pointer">ABRIR</button>
            <span style="font-family:var(--t-display);font-size:11px;letter-spacing:0.18em">${esc(s.dateShort)}</span>
          </div>
        </div>`;
    } else {
      const topLabel = tpl.category === 'xv' ? s.eventTitleEs : s.envelopeNoteEs;
      const subScript = s.envelopeSubScriptEs || s.envelopeNoteEs;
      coverHtml = `
        <div class="live-cover cov-sello" id="liveCover">
          <div class="cov-sello__flap"></div>
          <div class="mini-tpl__botanical mini-tpl__botanical--tr">${botanicalSketchSvg(sketchColor)}</div>
          <div class="mini-tpl__botanical mini-tpl__botanical--bl">${botanicalSketchSvg(sketchColor)}</div>

          <div style="position:relative;z-index:5">
            <span class="tpl-eyebrow">${esc(topLabel)}</span>
            <div class="tpl-hero-name" style="font-size:3.6rem">${esc(s.honoree)}</div>
            <div style="font-family:var(--t-display);font-size:11px;letter-spacing:0.22em;opacity:.85">${esc(s.dateDisplay)}</div>
          </div>

          <div style="position:relative;z-index:6;display:flex;flex-direction:column;align-items:center">
            <button type="button" class="cov-seal-3d-btn" id="openCoverBtn" aria-label="Toca el sello para abrir">${renderSeal3D(tpl, 118)}</button>
            <span style="font-family:var(--t-display);font-size:9.5px;letter-spacing:0.2em;opacity:.86;margin-top:6px">${esc(s.envelopePromptEs)}</span>
            <span style="font-family:var(--t-script);font-size:1.45rem;margin-top:6px;opacity:.92">${esc(subScript)}</span>
          </div>

          <div style="position:relative;z-index:5">
            <span style="font-family:var(--t-display);font-size:9px;letter-spacing:0.22em;opacity:.7">${esc(s.envelopeFooterEs || 'UNA INVITACIÓN PARA TI')}</span>
          </div>
        </div>`;
    }

    // 2. HÉROE INTERIOR SEGÚN MOTOR
    let heroSectionHtml = '';
    if (isEditorial) {
      const waveFill = tpl.theme.isBautizoEditorial ? tpl.theme.surface : tpl.theme.bg;
      heroSectionHtml = `
        <section class="tpl-fullbleed-hero${tpl.theme.isBautizoEditorial ? ' is-ivory-shade' : ''}">
          <img class="tpl-fullbleed-hero__img" src="${esc(p.hero)}" alt="${esc(s.honoree)}" />
          <div class="tpl-fullbleed-hero__shade"></div>
          <div class="tpl-fullbleed-hero__top">
            ${tpl.category === 'bautizo' ? motifSvg('dove', '#fffdf9', 36) : `<div style="font-family:var(--t-display);font-size:1.45rem;letter-spacing:0.12em">${esc(s.topTagEs || 'XV')}</div>`}
            <span class="tpl-eyebrow" style="color:#fffdf9;margin-top:4px" data-es="${esc(s.eventTagEs)}" data-en="${esc(s.eventTagEn)}">${esc(s.eventTagEs)}</span>
          </div>
          <div class="tpl-fullbleed-hero__bottom">
            <span class="tpl-eyebrow" style="color:#fffdf9" data-es="${esc(s.eventTitleEs)}" data-en="${esc(s.eventTitleEn)}">${esc(s.eventTitleEs)}</span>
            <div style="font-family:var(--t-script);font-size:4.2rem;line-height:1;color:#fffdf9;text-shadow:0 6px 24px rgba(0,0,0,0.45)">${esc(s.honoree)}</div>
            <div style="font-family:var(--t-display);font-size:11px;letter-spacing:0.22em;opacity:.88;margin-top:6px">${esc(s.dateDisplay)}</div>
          </div>
          <svg class="tpl-wave-divider" viewBox="0 0 440 48" preserveAspectRatio="none">
            <path d="M0 24 C120 52 290 -6 440 26 L440 48 L0 48 Z" fill="${waveFill}"/>
          </svg>
        </section>`;
    } else if (isSplit) {
      heroSectionHtml = `
        <section class="tpl-sec" style="padding-top:52px">
          <span class="tpl-eyebrow" data-es="— ${esc(s.eventTitleEs)} —" data-en="— ${esc(s.eventTitleEn)} —">— ${esc(s.eventTitleEs)} —</span>
          <div class="tpl-esmeralda-arch-wrap">
            <div class="tpl-esmeralda-arch">
              <div class="tpl-esmeralda-arch__inner">
                <img src="${esc(p.hero)}" alt="${esc(s.honoree)}" />
              </div>
            </div>
            <div class="tpl-gold-flower tpl-gold-flower--bl">${goldFlower3DSvg()}</div>
            <div class="tpl-gold-flower tpl-gold-flower--mr">${goldFlower3DSvg()}</div>
          </div>
          <div class="tpl-hero-name" style="margin-top:4px">${esc(s.honoree)}</div>
          <div class="tpl-artdeco-date">
            <div class="tpl-artdeco-date__day">${esc(s.dayName)}</div>
            <div class="tpl-artdeco-date__row">
              <span class="tpl-artdeco-date__side">${esc(s.monthShort)}</span>
              <span class="tpl-artdeco-date__num">${esc(s.dayNum)}</span>
              <span class="tpl-artdeco-date__side">${esc(s.yearNum)}</span>
            </div>
          </div>
          <span class="tpl-scroll-cue">↓ Desliza para descubrir</span>
        </section>`;
    } else {
      heroSectionHtml = `
        <section class="tpl-sec" style="padding-top:50px">
          <span class="tpl-eyebrow" data-es="${esc(s.eventTagEs)}" data-en="${esc(s.eventTagEn)}">${esc(s.eventTagEs)}</span>
          <div class="tpl-hero-portrait${tpl.theme.circularPortrait ? ' is-circle' : ''}">
            ${tpl.theme.circularPortrait ? '<div class="tpl-halo-ring"></div>' : ''}
            <img src="${esc(p.hero)}" alt="${esc(s.honoree)}" />
          </div>
          <div class="${isPearl ? 'tpl-ribbon-banner' : ''}">
            <div class="tpl-hero-name">${esc(s.honoree)}</div>
          </div>
          <div><span class="tpl-date-pill">${esc(s.dateDisplay)}</span></div>
          <span class="tpl-scroll-cue">↓ Descubre mi invitación</span>
        </section>`;
    }

    // 3. GALERÍA CON FOTOGRAFÍA REAL
    let galleryHtml = '';
    const galPhotos = p.gallery || [p.hero];
    if (s.galleryStyle === 'arch-carousel') {
      galleryHtml = `
        <div class="tpl-arch-carousel">
          <button type="button" class="tpl-action-btn" id="archPrev" style="margin:0;padding:8px 13px">←</button>
          <button type="button" class="tpl-arch-card js-lightbox" id="archCard" data-cap="${esc(s.galleryCaptions[0])}" data-img="${esc(galPhotos[0])}">
            <img id="archImg" src="${esc(galPhotos[0])}" alt="${esc(s.galleryCaptions[0])}" loading="lazy"/>
            <div class="tpl-gallery-tile__cap">
              <strong id="archLabel" style="display:block;font-size:12px">${esc(s.galleryCaptions[0])}</strong>
              <span id="archIdx" style="font-size:10px;opacity:.8">01 / ${String(s.galleryCaptions.length).padStart(2, '0')}</span>
            </div>
          </button>
          <button type="button" class="tpl-action-btn" id="archNext" style="margin:0;padding:8px 13px">→</button>
        </div>`;
    } else if (s.galleryStyle === 'stacked-deck') {
      galleryHtml = `
        <div class="tpl-deck" id="tplDeck">
          ${s.galleryCaptions.map((c, i) => `
            <div class="tpl-deck-card" style="transform:translateY(${i * 6}px) rotate(${(i - 2) * 3}deg);z-index:${10 - i}">
              <img src="${esc(galPhotos[i % galPhotos.length])}" alt="${esc(c)}" loading="lazy"/>
              <div class="tpl-gallery-tile__cap"><strong>${esc(c)}</strong> · Toca para pasar</div>
            </div>`).join('')}
        </div>`;
    } else {
      galleryHtml = `
        <div class="tpl-gallery-grid">
          ${s.galleryCaptions.map((c, i) => `
            <button type="button" class="tpl-gallery-tile${i === 4 && isSplit ? ' is-wide' : ''} js-lightbox" data-cap="${esc(c)}" data-img="${esc(galPhotos[i % galPhotos.length])}">
              <img src="${esc(galPhotos[i % galPhotos.length])}" alt="${esc(c)}" loading="lazy"/>
              <span class="tpl-gallery-tile__cap">${esc(c)}</span>
            </button>`).join('')}
        </div>`;
    }

    const calDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((h) => `<span class="is-head">${h}</span>`).join('')
      + Array.from({ length: 6 }, () => '<span></span>').join('')
      + Array.from({ length: 31 }, (_, i) => `<span class="${i + 1 === 21 ? 'is-target' : ''}">${i + 1}</span>`).join('');

    const decorHtml = tpl.theme.decorVariant ? `<div class="tpl-decor-top">${cornerDecorSvg(tpl.theme.decorVariant)}</div>` : '';
    const butterfliesHtml = tpl.theme.decorVariant === 'pink-butterflies'
      ? `<div class="tpl-butterfly" style="top:22%;left:82%">${motifSvg('butterfly', '#d97fa0', 42)}</div>`
      : '';

    const welcomeCls = isEditorial
      ? (tpl.theme.isBautizoEditorial ? 'tpl-sec--paper tpl-sec--double-frame' : 'tpl-sec--silk')
      : '';

    const interlude1 = isEditorial && p.interludes && p.interludes[0]
      ? `<div class="tpl-interlude-photo tpl-reveal"><img src="${esc(p.interludes[0])}" alt="" loading="lazy"/><div class="tpl-interlude-photo__cap">${esc(s.galleryCaptions[0])}</div></div>`
      : '';

    container.innerHTML = `
      <div class="live-inv is-locked${isLight ? ' is-light' : ''}${isPearl ? ' live-bg-pearl' : ''}" id="liveRoot" style="${themeStyleVars(tpl)}">
        ${coverHtml}
        ${butterfliesHtml}
        <button type="button" class="live-lang-btn" id="liveLangBtn"><b>ES</b><span>EN</span></button>
        ${decorHtml}

        <div class="live-inner${isFluid ? ' is-fluid' : ''}${isPearl ? ' is-pearl' : ''}">
          ${heroSectionHtml}

          <!-- BIENVENIDA / FRASE -->
          <section class="tpl-sec tpl-reveal ${welcomeCls}">
            ${s.welcomeEyebrowEs ? `<span class="tpl-eyebrow">${esc(s.welcomeEyebrowEs)}</span>` : ''}
            ${s.welcomeHeadlineEs ? `<h3 style="font-family:var(--t-display);font-size:1.75rem;font-weight:500;line-height:1.2;margin-bottom:12px">${esc(s.welcomeHeadlineEs)}</h3>` : ''}
            <p class="tpl-quote" data-es="“${esc(s.quoteEs)}”" data-en="“${esc(s.quoteEn)}”">“${esc(s.quoteEs)}”</p>
          </section>

          ${interlude1}

          <!-- PADRES Y PADRINOS -->
          <section class="tpl-sec tpl-reveal${isEditorial ? ' tpl-sec--paper tpl-sec--double-frame' : ''}">
            <span class="tpl-eyebrow" data-es="CON LA BENDICIÓN DE DIOS Y DE" data-en="WITH GOD'S BLESSING AND">CON LA BENDICIÓN DE DIOS Y DE</span>
            <div class="tpl-card">
              <strong style="font-family:var(--t-display);font-size:11.5px;letter-spacing:0.16em">PADRES</strong>
              <p style="margin-top:8px;font-size:15px">${esc(s.parents[0])}<br/>&amp;<br/>${esc(s.parents[1])}</p>
            </div>
            <div class="tpl-card">
              <strong style="font-family:var(--t-display);font-size:11.5px;letter-spacing:0.16em">PADRINOS</strong>
              <p style="margin-top:8px;font-size:15px">${esc(s.godparents[0])}<br/>&amp;<br/>${esc(s.godparents[1])}</p>
            </div>
          </section>

          <!-- FECHA Y CONTADOR -->
          <section class="tpl-sec tpl-reveal${isEditorial ? ' tpl-sec--band' : ''}">
            <h3 class="tpl-ink-title" data-es="Reserva la fecha" data-en="Save the date">Reserva la fecha</h3>
            <p style="font-size:13px;opacity:.82">${esc(s.monthYearEs)}</p>
            <div class="tpl-calendar">${calDays}</div>
            <div class="tpl-countdown js-countdown" data-iso="${s.isoDate}"></div>
            <button type="button" class="tpl-action-btn js-ics">Agendar fecha (.ics)</button>
          </section>

          <!-- UBICACIONES CON FOTO REAL -->
          <section class="tpl-sec tpl-reveal${isEditorial ? ' tpl-sec--paper' : ''}">
            <h3 class="tpl-ink-title" data-es="Ubicaciones" data-en="Venues">Ubicaciones</h3>
            <div class="tpl-card">
              <img class="tpl-venue-img" src="${esc(p.ceremony)}" alt="${esc(s.ceremony.place)}" loading="lazy"/>
              <span class="tpl-eyebrow">${esc(s.ceremony.titleEs)} · ${s.ceremony.time}</span>
              <h4 style="font-family:var(--t-display);font-size:1.2rem">${esc(s.ceremony.place)}</h4>
              <p style="font-size:13px;opacity:.82;margin-top:4px">${esc(s.ceremony.address)}</p>
              <a class="tpl-action-btn" href="https://maps.google.com/?q=${encodeURIComponent(s.ceremony.address)}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
            </div>
            <div class="tpl-card">
              <img class="tpl-venue-img" src="${esc(p.reception)}" alt="${esc(s.reception.place)}" loading="lazy"/>
              <span class="tpl-eyebrow">${esc(s.reception.titleEs)} · ${s.reception.time}</span>
              <h4 style="font-family:var(--t-display);font-size:1.2rem">${esc(s.reception.place)}</h4>
              <p style="font-size:13px;opacity:.82;margin-top:4px">${esc(s.reception.address)}</p>
              <a class="tpl-action-btn" href="https://maps.google.com/?q=${encodeURIComponent(s.reception.address)}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
            </div>
          </section>

          <!-- ITINERARIO -->
          <section class="tpl-sec tpl-reveal${isEditorial ? ' tpl-sec--gold' : ''}">
            <h3 class="tpl-ink-title" data-es="Programa del evento" data-en="Event Schedule">Programa del evento</h3>
            <div class="tpl-timeline">
              ${s.itinerary.map((it) => `<div class="tpl-tl-item${tpl.id === 'ernesto-bautizo' ? ' tpl-card is-glass' : ''}" style="margin:0"><span class="tpl-tl-time">${it.time}</span><span data-es="${esc(it.labelEs)}" data-en="${esc(it.labelEn)}">${esc(it.labelEs)}</span></div>`).join('')}
            </div>
          </section>

          <!-- GALERÍA -->
          <section class="tpl-sec tpl-reveal${isEditorial ? ' tpl-sec--paper' : ''}">
            <h3 class="tpl-ink-title" data-es="Galería de retratos" data-en="Portrait Gallery">Galería de retratos</h3>
            ${galleryHtml}
          </section>

          <!-- VESTIMENTA Y REGALOS -->
          <section class="tpl-sec tpl-reveal${isEditorial ? ' tpl-sec--band' : ''}">
            <h3 class="tpl-ink-title" data-es="Detalles del evento" data-en="Event Details">Detalles del evento</h3>
            <div class="tpl-card">
              <strong style="font-size:11.5px;letter-spacing:0.14em">CÓDIGO DE VESTIMENTA</strong>
              <p style="font-size:13.5px;margin-top:6px">${esc(s.dressCodeEs)}</p>
            </div>
            <div class="tpl-card">
              <strong style="font-size:11.5px;letter-spacing:0.14em">LLUVIA DE SOBRES · REGALOS</strong>
              <p style="font-size:12.5px;margin-top:6px">${esc(s.bank)}</p>
              <button type="button" class="tpl-action-btn is-breathe js-copy" data-copy="${esc(s.bank)}">Copiar cuenta</button>
            </div>
            <div class="tpl-card">
              <strong style="font-size:11.5px;letter-spacing:0.14em">BUZÓN DE DESEOS · ${esc(s.hashtag)}</strong>
              <textarea class="tpl-input" rows="2" placeholder="Escribe tus buenos deseos..."></textarea>
              <button type="button" class="tpl-action-btn js-rsvp-confirm">Enviar mensaje</button>
            </div>
          </section>

          <!-- CONFIRMACIÓN O PASE QR -->
          <section class="tpl-sec tpl-reveal${isEditorial ? ' tpl-sec--paper' : ''}">
            <p style="font-size:12.5px;opacity:.82;margin-bottom:14px">${esc(s.infoEs)}</p>
            ${
              s.tableNumber
                ? `<div class="tpl-qr-card">
                     <span class="tpl-eyebrow">PASE PERSONALIZADO CON QR</span>
                     <strong style="font-family:var(--t-display);font-size:1.3rem">${esc(s.guestName)}</strong>
                     <span style="font-size:13px">${s.passes} Personas · <strong>${esc(s.tableNumber)}</strong></span>
                     ${qrMatrixSvg(6)}
                     <span style="font-size:11px;opacity:.7">${esc(s.closingEs)}</span>
                   </div>`
                : `<div class="tpl-rsvp-box">
                     <span class="tpl-eyebrow">FAVOR DE CONFIRMAR ASISTENCIA</span>
                     <p style="font-size:14.5px">Invitación para <strong>${esc(s.guestName)}</strong></p>
                     <p style="font-family:var(--t-display);font-size:11px;margin-top:4px;opacity:.8">PASE PARA ${s.passes} PERSONAS</p>
                     <div class="tpl-radio-row">
                       <button type="button" class="tpl-radio-pill is-selected js-rsvp-opt">Asistiré</button>
                       <button type="button" class="tpl-radio-pill js-rsvp-opt">No asistiré</button>
                     </div>
                     <button type="button" class="tpl-action-btn js-rsvp-confirm">Confirmar asistencia</button>
                   </div>`
            }
          </section>

          <section class="tpl-sec${isEditorial ? (tpl.theme.isBautizoEditorial ? ' tpl-sec--paper' : ' tpl-sec--silk') : ''}">
            <div style="font-family:var(--t-script);font-size:2.6rem">${esc(s.honoree)}</div>
            <p style="font-size:13px;opacity:.84">${esc(s.closingEs)}</p>
            <p style="font-size:9.5px;opacity:.55;margin-top:16px;letter-spacing:0.16em">DISEÑO INTERACTIVO · CRY™ STUDIO</p>
          </section>
        </div>

        <button type="button" class="live-music-btn" id="liveMusicBtn" aria-label="Música de fondo">
          <span class="live-music-eq"><i></i><i></i><i></i><i></i></span>
        </button>
      </div>`;

    const root = container.querySelector('#liveRoot');
    const cover = container.querySelector('#liveCover');
    const openBtn = container.querySelector('#openCoverBtn');
    const musicBtn = container.querySelector('#liveMusicBtn');
    const langBtn = container.querySelector('#liveLangBtn');

    let stopDust = null;
    const innerEl = container.querySelector('.live-inner');
    if (isSplit && innerEl) stopDust = mountGoldDustCanvas(innerEl);

    let curLang = opts.lang || 'es';
    langBtn.addEventListener('click', () => {
      curLang = curLang === 'es' ? 'en' : 'es';
      root.querySelectorAll('[data-es][data-en]').forEach((el) => {
        el.textContent = curLang === 'es' ? el.dataset.es : el.dataset.en;
      });
      langBtn.innerHTML = curLang === 'es' ? '<b>ES</b><span>EN</span>' : '<span>ES</span><b>EN</b>';
      if (opts.onToggleLang) opts.onToggleLang(curLang);
    });

    openBtn.addEventListener('click', () => {
      cover.classList.add('is-opening');
      setTimeout(() => {
        cover.classList.add('is-open');
        cover.hidden = true;
        root.classList.remove('is-locked');
      }, 920);
      music.start();
      musicBtn.classList.add('is-playing');
    });

    musicBtn.addEventListener('click', () => {
      if (music.isPlaying()) {
        music.stop();
        musicBtn.classList.remove('is-playing');
      } else {
        music.start();
        musicBtn.classList.add('is-playing');
      }
    });

    if (s.galleryStyle === 'arch-carousel') {
      let aIdx = 0;
      const img = root.querySelector('#archImg');
      const lbl = root.querySelector('#archLabel');
      const num = root.querySelector('#archIdx');
      const card = root.querySelector('#archCard');
      const draw = () => {
        const src = galPhotos[aIdx % galPhotos.length];
        img.src = src;
        lbl.textContent = s.galleryCaptions[aIdx];
        num.textContent = `${String(aIdx + 1).padStart(2, '0')} / ${String(s.galleryCaptions.length).padStart(2, '0')}`;
        card.dataset.cap = s.galleryCaptions[aIdx];
        card.dataset.img = src;
      };
      root.querySelector('#archPrev').addEventListener('click', () => { aIdx = (aIdx - 1 + s.galleryCaptions.length) % s.galleryCaptions.length; draw(); });
      root.querySelector('#archNext').addEventListener('click', () => { aIdx = (aIdx + 1) % s.galleryCaptions.length; draw(); });
    }

    const deck = root.querySelector('#tplDeck');
    if (deck) {
      let top = 0;
      const cards = [...deck.querySelectorAll('.tpl-deck-card')];
      deck.addEventListener('click', () => {
        top = (top + 1) % cards.length;
        cards.forEach((c, i) => {
          const offset = (i - top + cards.length) % cards.length;
          c.style.transform = `translateY(${offset * 6}px) rotate(${(offset - 2) * 3}deg)`;
          c.style.zIndex = String(10 - offset);
        });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-in'); });
      },
      { root, threshold: 0.12 }
    );
    root.querySelectorAll('.tpl-reveal, .tpl-interlude-photo, .tpl-ink-title').forEach((el) => observer.observe(el));

    updateCountdowns(root);
    const cdTimer = setInterval(() => updateCountdowns(root), 1000);
    bindCommonActions(root, tpl);

    return () => {
      observer.disconnect();
      clearInterval(cdTimer);
      if (stopDust) stopDust();
      music.stop();
    };
  }

  window.CRYEngines = { renderMiniScreen, mountLiveDemo };
})();
