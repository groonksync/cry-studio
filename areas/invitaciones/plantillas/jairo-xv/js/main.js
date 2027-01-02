/**
 * Motor Interactivo — Mis XV Años de Jairo Tola Mendez
 * - Carta inicial con chispas en la zona superior y botón "Ábreme" (activa la música al abrir).
 * - Hero con caballero en el trono en 4 capas (fondo -> chispas detrás -> caballero -> chispas delante) + Titulo.png.
 * - Control discreto de reproducción/silencio (botón flotante + acceso inferior).
 * - Cuenta regresiva grande en Marco.png, RSVP profesional, GPS interactivo con copia rápida y mapa real.
 */
(function () {
  const cfg = window.INVITATION_CONFIG || {};
  const IS_AUTOPREVIEW = new URLSearchParams(window.location.search).get("autopreview") === "1";

  function showToast(message) {
    const toast = document.getElementById("ui-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("is-shown"), 2400);
  }

  // =========================================================================
  // 1. HIDRATACIÓN DE DATOS REALES DESDE config.js
  // =========================================================================
  function hydrateContent() {
    const map = {
      "cfg-hero-subtitle": `${cfg.honoreeLastName || "Tola Mendez"} • ${cfg.eventDayNumber || "09"} • ${cfg.eventMonthName || "Enero"} • ${cfg.eventYear || 2027}`,
      "cfg-dress-main": cfg.dressCodeSub || "Traje formal • Vestimenta de gala",
      "cfg-reserved-note": cfg.reservedColorsNote,
      "cfg-venue-address": cfg.venueAddress,
      "cfg-event-time": cfg.eventTimeLabel,
      "cfg-welcome-message": cfg.welcomeMessage,
      "cfg-father-name": cfg.fatherName,
      "cfg-mother-name": cfg.motherName,
      "cfg-studio-name": cfg.studioName
    };

    Object.entries(map).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el && value !== undefined) el.textContent = value;
    });

    const mapsLink = document.getElementById("cfg-maps-link");
    if (mapsLink && cfg.mapsUrl) mapsLink.href = cfg.mapsUrl;

    const studioLink = document.getElementById("cfg-studio-link");
    if (studioLink && cfg.studioWhatsapp) studioLink.href = cfg.studioWhatsapp;
  }

  // =========================================================================
  // 2. CALIBRACIÓN EXACTA DE ZONA DE CHISPAS ARRIBA DE LA CARTA ROJA (y=805)
  // =========================================================================
  function syncCartaSparksZone() {
    const viewport = document.getElementById("envelope-wrapper");
    const canvas = document.getElementById("carta-sparks-canvas");
    if (!viewport || !canvas) return;

    const rect = viewport.getBoundingClientRect();
    const vw = rect.width || window.innerWidth;
    const vh = rect.height || window.innerHeight;
    const imgW = 1237;
    const imgH = 2200;
    const scale = Math.max(vw / imgW, vh / imgH);
    const offsetY = (vh - imgH * scale) / 2;
    // y=805 es exactamente el borde dorado superior de la carta roja en inicio-carta.webp
    const envelopeTopPx = Math.max(48, Math.floor(offsetY + 805 * scale));
    canvas.style.height = `${envelopeTopPx}px`;
  }

  // =========================================================================
  // 2B. CHISPAS DE FUEGO OPTIMIZADAS (SIN shadowBlur COSTOSO + AUTO-PAUSA GPU)
  // =========================================================================
  function createLineSparksLayer(containerId, canvasId, options) {
    const host = document.getElementById(containerId);
    const canvas = document.getElementById(canvasId);
    if (!host || !canvas) return { pause() {}, resume() {} };
    const ctx = canvas.getContext("2d", { alpha: true });

    let width = 0;
    let height = 0;
    let active = options.startPaused ? false : true;
    let rafId = 0;

    function resize() {
      if (options.topBandOnly) syncCartaSparksZone();
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = Math.max(300, Math.floor(rect.width));
      height = canvas.height = Math.max(80, Math.floor(rect.height));
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    function spawnSpark(initial) {
      let startY;
      if (options.topBandOnly) {
        startY = initial
          ? height * (0.12 + Math.random() * 0.88)
          : height * (0.86 + Math.random() * 0.16);
      } else if (options.frontOnly) {
        startY = initial
          ? height * (0.50 + Math.random() * 0.50)
          : height * (0.74 + Math.random() * 0.30);
      } else {
        startY = initial ? Math.random() * height : height + 10 + Math.random() * 55;
      }

      const speed = options.speedMin + Math.random() * (options.speedMax - options.speedMin);
      const angle = -Math.PI * (0.36 + Math.random() * 0.24);
      const length = options.lenMin + Math.random() * (options.lenMax - options.lenMin);

      return {
        x: Math.random() * width,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length,
        thickness: options.thickMin + Math.random() * (options.thickMax - options.thickMin),
        life: initial ? Math.random() : 0,
        decay: 0.0055 + Math.random() * 0.0075,
        phase: Math.random() * Math.PI * 2,
        warmGold: Math.random() < 0.42,
        emberDot: options.mixEmbers && Math.random() < 0.28
      };
    }

    const sparks = Array.from({ length: options.count }, () => spawnSpark(true));

    function tick() {
      if (!active) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.phase += 0.08;
        s.x += s.vx + Math.sin(s.phase) * 0.34;
        s.y += s.vy;
        s.life += s.decay;

        if (s.life >= 1 || s.y < -55 || s.x < -55 || s.x > width + 55) {
          sparks[i] = spawnSpark(false);
          continue;
        }

        const env = Math.sin(s.life * Math.PI);
        const alpha = env * (0.65 + 0.35 * Math.sin(s.phase * 2.6)) * options.maxAlpha;
        if (alpha <= 0.03) continue;

        if (s.emberDot) {
          const r = s.thickness * 1.9;
          ctx.fillStyle = `rgba(255, 162, 62, ${alpha * 0.36})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, r * 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255, 244, 206, ${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, r * 0.85, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        const mag = Math.hypot(s.vx, s.vy) || 1;
        const tailX = s.x - (s.vx / mag) * s.length;
        const tailY = s.y - (s.vy / mag) * s.length;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        if (s.warmGold) {
          grad.addColorStop(0, "rgba(255, 130, 36, 0)");
          grad.addColorStop(0.55, `rgba(255, 198, 92, ${alpha * 0.72})`);
          grad.addColorStop(1, `rgba(255, 250, 224, ${alpha})`);
        } else {
          grad.addColorStop(0, "rgba(184, 20, 36, 0)");
          grad.addColorStop(0.5, `rgba(255, 102, 26, ${alpha * 0.84})`);
          grad.addColorStop(1, `rgba(255, 232, 168, ${alpha})`);
        }

        // Trazo exterior suave + núcleo brillante (sin shadowBlur costoso en móvil)
        ctx.strokeStyle = s.warmGold ? `rgba(255, 196, 94, ${alpha * 0.22})` : `rgba(255, 92, 24, ${alpha * 0.24})`;
        ctx.lineWidth = s.thickness * 3;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.thickness;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(tick);
    }

    function pause() {
      active = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function resume() {
      if (active) return;
      active = true;
      resize();
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    if (active) rafId = requestAnimationFrame(tick);
    return { pause, resume };
  }

  // =========================================================================
  // 3. MOTOR DE MÚSICA DUAL (INTRO EN CARTA -> CROSSFADE A AMOR) + SFX REALES
  // =========================================================================
  class RoyalSFX {
    constructor(player) {
      this.player = player;
      this.ctx = null;
      this.noiseBuffer = null;
      this.lastRevealAt = 0;
    }

    ensureCtx() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      if (!this.noiseBuffer && this.ctx) {
        const len = Math.floor(this.ctx.sampleRate * 1.4);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        this.noiseBuffer = buf;
      }
      return this.ctx;
    }

    // Desbloqueo garantizado de Web Audio dentro de un gesto de usuario (iOS / Safari / Chrome)
    unlock() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      try {
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        const silent = ctx.createBuffer(1, 1, 22050);
        const node = ctx.createBufferSource();
        node.buffer = silent;
        node.connect(ctx.destination);
        node.start(0);
      } catch (_) {}
    }

    canPlay() {
      return !this.player || !this.player.mutedByUser;
    }

    // Sello al abrir la carta ("ÁBREME")
    playSealOpen() {
      if (!this.canPlay()) return;
      const ctx = this.ensureCtx();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(700, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.18);
      filter.Q.value = 1.5;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.38);
    }

    // Whoosh cinematográfico + impacto grave al hacer zoom-out el título "MIS XV AÑOS · JAIRO"
    playTitleZoom() {
      if (!this.canPlay()) return;
      const ctx = this.ensureCtx();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1850, now);
      bp.frequency.exponentialRampToValueAtTime(220, now + 0.78);
      bp.Q.value = 2.0;

      const wg = ctx.createGain();
      wg.gain.setValueAtTime(0.001, now);
      wg.gain.linearRampToValueAtTime(0.36, now + 0.22);
      wg.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

      src.connect(bp);
      bp.connect(wg);
      wg.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.95);

      const sub = ctx.createOscillator();
      sub.type = "sine";
      sub.frequency.setValueAtTime(124, now + 0.22);
      sub.frequency.exponentialRampToValueAtTime(36, now + 0.92);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.0001, now + 0.22);
      sg.gain.linearRampToValueAtTime(0.4, now + 0.30);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
      sub.connect(sg);
      sg.connect(ctx.destination);
      sub.start(now + 0.22);
      sub.stop(now + 1.05);
    }

    // Impacto del escudo + choque metálico nítido de las dos espadas cruzándose en X
    playShieldAndSwords() {
      if (!this.canPlay()) return;
      const ctx = this.ensureCtx();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      // 1) Impacto resonante del escudo (t=0)
      const thud = ctx.createOscillator();
      thud.type = "triangle";
      thud.frequency.setValueAtTime(145, now);
      thud.frequency.exponentialRampToValueAtTime(40, now + 0.34);
      const tg = ctx.createGain();
      tg.gain.setValueAtTime(0.001, now);
      tg.gain.linearRampToValueAtTime(0.36, now + 0.025);
      tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      thud.connect(tg);
      tg.connect(ctx.destination);
      thud.start(now);
      thud.stop(now + 0.45);

      // 2) Desenvaine de acero deslizándose (t=0.26s)
      const drawSrc = ctx.createBufferSource();
      drawSrc.buffer = this.noiseBuffer;
      const drawFilter = ctx.createBiquadFilter();
      drawFilter.type = "bandpass";
      drawFilter.frequency.setValueAtTime(2400, now + 0.26);
      drawFilter.frequency.exponentialRampToValueAtTime(5600, now + 0.50);
      drawFilter.Q.value = 5.5;
      const dg = ctx.createGain();
      dg.gain.setValueAtTime(0.0001, now + 0.26);
      dg.gain.linearRampToValueAtTime(0.22, now + 0.38);
      dg.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);
      drawSrc.connect(drawFilter);
      drawFilter.connect(dg);
      dg.connect(ctx.destination);
      drawSrc.start(now + 0.26);
      drawSrc.stop(now + 0.56);

      // 3) Choque metálico de espadas en X (t=0.44s)
      const clashAt = now + 0.44;
      const partials = [
        [1480, 0.22, 0.85],
        [2360, 0.19, 0.95],
        [3640, 0.16, 0.78],
        [5180, 0.12, 0.62],
        [6820, 0.08, 0.42]
      ];
      partials.forEach(([freq, amp, dur]) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, clashAt);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.985, clashAt + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, clashAt);
        g.gain.linearRampToValueAtTime(amp, clashAt + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, clashAt + dur);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(clashAt);
        osc.stop(clashAt + dur + 0.04);
      });

      const sparkSrc = ctx.createBufferSource();
      sparkSrc.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(3000, clashAt);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.0001, clashAt);
      sg.gain.linearRampToValueAtTime(0.34, clashAt + 0.006);
      sg.gain.exponentialRampToValueAtTime(0.0001, clashAt + 0.26);
      sparkSrc.connect(hp);
      hp.connect(sg);
      sg.connect(ctx.destination);
      sparkSrc.start(clashAt);
      sparkSrc.stop(clashAt + 0.28);
    }

    playSectionShimmer() {
      if (!this.canPlay()) return;
      const nowMs = Date.now();
      if (nowMs - this.lastRevealAt < 1100) return;
      this.lastRevealAt = nowMs;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, now);
      osc.frequency.exponentialRampToValueAtTime(792, now + 0.24);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.045, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    }

    playUiTick() {
      if (!this.canPlay()) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.05);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.08, now + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    }

    // Fanfarria brillante de premio / celebración al descargar el QR de regalos
    playConfettiFanfare() {
      if (!this.canPlay()) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((freq, i) => {
        const t = now + i * 0.068;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.58);
      });
    }
  }

  class RoyalMusicPlayer {
    constructor() {
      this.isPlaying = false;
      this.introPlaying = false;
      this.mutedByUser = IS_AUTOPREVIEW;
      this.introEl = document.getElementById("audio-intro") || (cfg.introAudioUrl ? new Audio(cfg.introAudioUrl) : null);
      this.audioEl = document.getElementById("audio-main") || (cfg.audioUrl ? new Audio(cfg.audioUrl) : null);
      this.audioCtx = null;
      this.timer = null;
      this.stepIndex = 0;

      if (this.introEl) {
        if (cfg.introAudioUrl && !this.introEl.getAttribute("src")) this.introEl.src = cfg.introAudioUrl;
        this.introEl.loop = true;
        this.introEl.volume = 0.78;
      }

      if (this.audioEl) {
        if (cfg.audioUrl && !this.audioEl.getAttribute("src")) this.audioEl.src = cfg.audioUrl;
        this.audioEl.loop = true;
        this.audioEl.volume = 0.88;
      }
    }

    syncIntroUI() {
      const btn = document.getElementById("carta-audio-btn");
      const label = document.getElementById("carta-audio-label");
      if (btn) btn.classList.toggle("is-playing", this.introPlaying);
      if (label) label.textContent = this.introPlaying ? "Intro" : "Activar sonido";
    }

    startIntro() {
      if (!this.introEl || this.isPlaying || this.mutedByUser) return;
      if (!this.introEl.paused) {
        this.introPlaying = true;
        this.syncIntroUI();
        return;
      }
      this.introEl.volume = 0.78;
      const p = this.introEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          this.introPlaying = true;
          this.syncIntroUI();
        }).catch(() => {
          this.introPlaying = false;
          this.syncIntroUI();
        });
      }
    }

    toggleIntro() {
      if (!this.introEl) return;
      if (this.introPlaying) {
        this.introEl.pause();
        this.introPlaying = false;
        this.mutedByUser = true;
        this.syncIntroUI();
      } else {
        this.mutedByUser = false;
        this.startIntro();
      }
    }

    fadeOutIntro() {
      if (!this.introEl) return;
      this.introPlaying = false;
      this.syncIntroUI();
      const el = this.introEl;
      if (el.paused) return;
      const startVol = el.volume || 0.78;
      const steps = 10;
      let step = 0;
      const iv = setInterval(() => {
        step++;
        try { el.volume = Math.max(0, startVol * (1 - step / steps)); } catch (_) {}
        if (step >= steps) {
          clearInterval(iv);
          el.pause();
          try { el.currentTime = 0; el.volume = startVol; } catch (_) {}
        }
      }, 36);
    }

    playTone(freq, duration, level, type) {
      if (!this.audioCtx) return;
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(level, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    startSynth() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) this.audioCtx = new AudioCtx();
      if (this.audioCtx.state === "suspended") this.audioCtx.resume();

      const waltz = [
        [293.66, 587.33], [440.0, 698.46], [440.0, 659.25],
        [329.63, 659.25], [440.0, 587.33], [440.0, 523.25],
        [261.63, 523.25], [392.0, 659.25], [392.0, 587.33],
        [220.0, 440.0],   [329.63, 523.25], [329.63, 493.88]
      ];

      const beat = () => {
        if (!this.isPlaying) return;
        const [bass, lead] = waltz[this.stepIndex % waltz.length];
        this.playTone(bass, 0.72, 0.05, "sine");
        this.playTone(lead, 0.62, 0.04, "triangle");
        this.stepIndex++;
      };

      beat();
      this.timer = setInterval(beat, 580);
    }

    stopSynth() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }

    syncUI() {
      const floatBtn = document.getElementById("audio-floating-btn");
      const floatIcon = document.getElementById("audio-btn-icon");
      const floatLabel = document.getElementById("audio-btn-label");

      const svgOn =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
      const svgOff =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';

      if (floatBtn) floatBtn.classList.toggle("is-playing", this.isPlaying);
      if (floatIcon) floatIcon.innerHTML = this.isPlaying ? svgOn : svgOff;
      if (floatLabel) floatLabel.textContent = this.isPlaying ? "Sonando" : "Silencio";
    }

    play() {
      if (this.isPlaying) return;
      this.mutedByUser = false;
      this.fadeOutIntro();
      this.isPlaying = true;
      if (this.audioEl) {
        try { this.audioEl.volume = 0.88; } catch (_) {}
        const playPromise = this.audioEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            this.isPlaying = false;
            this.syncUI();
          });
        }
      } else {
        this.startSynth();
      }
      this.syncUI();
    }

    pause() {
      if (!this.isPlaying) return;
      this.isPlaying = false;
      this.mutedByUser = true;
      if (this.audioEl) this.audioEl.pause();
      else this.stopSynth();
      this.syncUI();
    }

    toggle() {
      if (this.isPlaying) {
        this.pause();
        showToast("Música silenciada");
      } else {
        this.play();
        showToast(cfg.musicSubtitle || "Música activada");
      }
    }
  }

  // =========================================================================
  // 4. APERTURA DESDE LA CARTA INICIAL (TRANSICIÓN DE INTRO A AMOR + SFX)
  // =========================================================================
  function initCartaOpening(musicPlayer, sfx, onOpened) {
    const stage = document.getElementById("envelope-stage");
    const viewport = document.getElementById("envelope-wrapper");
    const openBtn = document.getElementById("carta-open-btn");
    const page = document.getElementById("cinema-page");
    const bottomNav = document.getElementById("bottom-royal-nav");
    const audioFloat = document.getElementById("audio-floating-btn");

    let opened = false;

    // Sonido de intro siempre activado desde el inicio (silenciado solo en autopreview del Hero)
    function ensureIntroPlays() {
      if (opened || IS_AUTOPREVIEW) return;
      try { sfx.unlock(); } catch (_) {}
      musicPlayer.mutedByUser = false;
      musicPlayer.startIntro();
    }

    if (!IS_AUTOPREVIEW) {
      ensureIntroPlays();
      if (musicPlayer.introEl) {
        musicPlayer.introEl.addEventListener("canplay", ensureIntroPlays, { once: true });
      }
      window.addEventListener("pageshow", ensureIntroPlays);
      window.addEventListener("focus", ensureIntroPlays, { once: true });
      document.addEventListener("pointerdown", ensureIntroPlays, { once: true, passive: true });
      document.addEventListener("touchstart", ensureIntroPlays, { once: true, passive: true });
      document.addEventListener("keydown", ensureIntroPlays, { once: true, passive: true });
    }

    function openCarta() {
      if (opened) return;
      opened = true;
      if (viewport) viewport.classList.add("is-opening");

      if (!IS_AUTOPREVIEW) {
        try {
          sfx.unlock();
          sfx.playSealOpen();
          musicPlayer.play();
        } catch (_) {}
      }

      setTimeout(() => {
        if (stage) stage.classList.add("is-hidden");
        document.body.classList.remove("locked");
        if (typeof onOpened === "function") onOpened();
        requestAnimationFrame(() => {
          if (page) page.classList.add("is-visible");
          if (bottomNav) bottomNav.classList.add("is-visible");
          if (audioFloat) audioFloat.classList.add("is-visible");
          document.dispatchEvent(new CustomEvent("jairoCartaAbierta"));
        });
        if (!IS_AUTOPREVIEW) {
          setTimeout(() => {
            try { sfx.playTitleZoom(); } catch (_) {}
          }, 210);
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 620);
    }

    if (openBtn) {
      openBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCarta();
      });
      openBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCarta();
        }
      });
    }
    if (viewport) viewport.addEventListener("click", openCarta);
  }

  // =========================================================================
  // 5. ITINERARIO, CONTADOR EN VIVO, COPIA DE DIRECCIÓN Y MODAL RSVP
  // =========================================================================
  function renderItinerary() {
    const list = document.getElementById("itinerary-list");
    if (!list || !Array.isArray(cfg.itinerary)) return;

    const icons = {
      crown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>',
      bus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>',
      music: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
      utensils: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
      sparkles: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>'
    };

    list.innerHTML = cfg.itinerary
      .map(
        (item, idx) => `
        <article class="rt-item reveal-el" style="--d: ${Math.min(idx * 95, 380)}ms;">
          <div class="rt-time">${item.time}</div>
          <div class="rt-node" aria-hidden="true">${icons[item.icon] || icons.sparkles}</div>
          <div class="rt-body">
            <h3 class="rt-title">${item.title}</h3>
            ${item.desc ? `<p class="rt-desc">${item.desc}</p>` : ""}
          </div>
        </article>`
      )
      .join("");
  }

  function initCountdown() {
    const target = new Date(cfg.eventDateISO || "2027-01-09T19:00:00").getTime();
    const els = {
      days: document.getElementById("cd-days"),
      hours: document.getElementById("cd-hours"),
      minutes: document.getElementById("cd-minutes"),
      seconds: document.getElementById("cd-seconds")
    };

    function update() {
      let diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      diff -= days * 86400000;
      const hours = Math.floor(diff / 3600000);
      diff -= hours * 3600000;
      const minutes = Math.floor(diff / 60000);
      diff -= minutes * 60000;
      const seconds = Math.floor(diff / 1000);

      if (els.days) els.days.textContent = String(days).padStart(2, "0");
      if (els.hours) els.hours.textContent = String(hours).padStart(2, "0");
      if (els.minutes) els.minutes.textContent = String(minutes).padStart(2, "0");
      if (els.seconds) els.seconds.textContent = String(seconds).padStart(2, "0");
    }

    update();
    setInterval(update, 1000);
  }

  function initLocationActions() {
    const copyBtn = document.getElementById("btn-copy-url");
    const shareBtn = document.getElementById("btn-share-location");
    const mapsUrl = cfg.mapsUrl || "https://maps.google.com/?q=-17.753498,-63.183674";
    const addr = cfg.venueAddress || "R/27 entre 3 y 4 anillo C/1 B/Ende #21";

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(mapsUrl)
            .then(() => showToast("Enlace de ubicación copiado"))
            .catch(() => showToast(mapsUrl));
        } else {
          showToast(mapsUrl);
        }
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const shareText = `Ubicación de los XV Años de ${cfg.honoreeName || "Jairo"} ${cfg.honoreeLastName || "Tola Mendez"}\n${addr}\n${mapsUrl}`;
        if (navigator.share) {
          try {
            await navigator.share({
              title: `Ubicación — Mis XV Años ${cfg.honoreeName || "Jairo"}`,
              text: `${addr}`,
              url: mapsUrl
            });
            return;
          } catch (_) {
            return;
          }
        }
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
      });
    }

    const mapIframe = document.getElementById("event-map-iframe");
    const modeBtns = document.querySelectorAll(".map-mode-btn");
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.mapType || "m";
        modeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        if (mapIframe) {
          mapIframe.src = `https://maps.google.com/maps?q=-17.753498,-63.183674&t=${type}&z=16&ie=UTF8&iwloc=&output=embed`;
        }
      });
    });
  }

  // Animación fluida de aparición de textos y secciones al deslizar (+ shimmer sutil)
  function initTextReveals(sfx) {
    const els = Array.from(document.querySelectorAll(".reveal-el"));
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-shown"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-shown");
            if (sfx && entry.target.classList.contains("editorial-title")) {
              try { sfx.playSectionShimmer(); } catch (_) {}
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((el) => obs.observe(el));
  }

  function initBottomNavAnimation() {
    const items = Array.from(document.querySelectorAll(".bottom-royal-nav .nav-shortcut"));
    if (!items.length) return;

    function setActive(index) {
      items.forEach((el, i) => el.classList.toggle("is-active", i === index));
    }

    items.forEach((el, idx) => {
      el.addEventListener("click", () => setActive(idx));
    });

    const tracked = [
      { id: "sec-hero", idx: 0 },
      { id: "sec-itinerario", idx: 1 },
      { id: "sec-ubicacion", idx: 2 }
    ];

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const found = tracked.find((t) => t.id === entry.target.id);
              if (found) setActive(found.idx);
            }
          });
        },
        { threshold: 0.3 }
      );
      tracked.forEach((t) => {
        const node = document.getElementById(t.id);
        if (node) obs.observe(node);
      });
    }

    setActive(0);
  }

  // Animación de Escudo + Espadas en X SOLO cuando el usuario desliza hasta verlo (+ choque metálico SFX)
  function initEmblemReveal(sfx) {
    const stage = document.getElementById("sec-emblema");
    if (!stage) return;
    let wasVisible = false;
    if (!("IntersectionObserver" in window)) {
      stage.classList.add("is-revealed");
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            stage.classList.add("is-revealed");
            if (!wasVisible && sfx) {
              wasVisible = true;
              try { sfx.playShieldAndSwords(); } catch (_) {}
            }
          } else if (!entry.isIntersecting) {
            stage.classList.remove("is-revealed");
            wasVisible = false;
          }
        });
      },
      { threshold: [0, 0.38] }
    );
    obs.observe(stage);
  }

  function initRSVP() {
    const triggers = [
      document.getElementById("btn-open-rsvp"),
      document.getElementById("btn-open-rsvp-footer"),
      document.getElementById("nav-rsvp-btn")
    ];
    const backdrop = document.getElementById("rsvp-backdrop");
    const closeBtn = document.getElementById("rsvp-close");
    const form = document.getElementById("rsvp-form");
    const submitBtn = document.getElementById("rsvp-submit-btn");
    const pills = document.querySelectorAll(".guest-pill");
    const customWrap = document.getElementById("rsvp-custom-guests-wrap");
    const customInput = document.getElementById("rsvp-custom-guests");
    let guestCount = 1;
    let isCustomGuests = false;

    const STORAGE_KEY = "xv_jairo_rsvps_v1";

    function saveLocalRSVP(record) {
      try {
        const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        list.unshift(record);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } catch (_) {}
    }

    async function persistRSVP(payload) {
      const fallbackRecord = {
        id: "loc_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        ...payload,
        createdAt: new Date().toISOString()
      };
      if (window.location.pathname.includes("/areas/invitaciones/plantillas/")) {
        saveLocalRSVP(fallbackRecord);
        return true;
      }
      try {
        const res = await fetch("/api/rsvps", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          saveLocalRSVP(data.record || fallbackRecord);
          return true;
        }
      } catch (_) {}
      saveLocalRSVP(fallbackRecord);
      return false;
    }

    const openSheet = () => backdrop && backdrop.classList.add("is-open");
    const closeSheet = () => backdrop && backdrop.classList.remove("is-open");

    triggers.forEach((btn) => btn && btn.addEventListener("click", openSheet));
    if (closeBtn) closeBtn.addEventListener("click", closeSheet);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeSheet();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSheet();
    });

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        const val = pill.dataset.guests || "1";
        if (val === "custom") {
          isCustomGuests = true;
          if (customWrap) customWrap.hidden = false;
          if (customInput) customInput.focus();
        } else {
          isCustomGuests = false;
          guestCount = Math.max(1, parseInt(val, 10) || 1);
          if (customWrap) customWrap.hidden = true;
        }
      });
    });

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const guestName = (document.getElementById("rsvp-name")?.value || "").trim();
        const guestPhone = (document.getElementById("rsvp-phone")?.value || "").trim();
        const note = (document.getElementById("rsvp-note")?.value || "").trim();

        if (!guestName || !guestPhone) {
          showToast("Ingresa tu nombre y número de teléfono");
          return;
        }

        const totalGuests = isCustomGuests
          ? Math.max(1, parseInt(customInput?.value || "5", 10) || 5)
          : guestCount;

        if (submitBtn) submitBtn.disabled = true;

        await persistRSVP({
          name: guestName,
          phone: guestPhone,
          guests: totalGuests,
          note
        });

        const phone = (cfg.whatsappPhone || "59167871137").replace(/\D/g, "");
        const honoree = `${cfg.honoreeName || "Jairo"} ${cfg.honoreeLastName || "Tola Mendez"}`.trim();
        const msg =
          `¡Hola! Confirmo mi asistencia a los *XV Años de ${honoree}*\n` +
          `• *Invitado:* ${guestName}\n` +
          `• *Teléfono:* ${guestPhone}\n` +
          `• *Personas confirmadas:* ${totalGuests}\n` +
          (note ? `• *Mensaje:* ${note}\n` : "") +
          `¡Será un honor asistir el sábado 09 de enero!`;

        showToast("¡Asistencia registrada! Abriendo WhatsApp...");
        form.reset();
        pills.forEach((p, idx) => p.classList.toggle("is-active", idx === 0));
        guestCount = 1;
        isCustomGuests = false;
        if (customWrap) customWrap.hidden = true;
        if (submitBtn) submitBtn.disabled = false;
        closeSheet();

        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      });
    }
  }

  // Explosión festiva de confeti dorado, carmesí y marfil al descargar el QR
  function launchRoyalConfetti(originEl) {
    const existing = document.getElementById("royal-confetti-canvas");
    if (existing) existing.remove();

    const canvas = document.createElement("canvas");
    canvas.id = "royal-confetti-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:400;";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = originEl ? originEl.getBoundingClientRect() : null;
    const cx = rect ? rect.left + rect.width / 2 : W * 0.5;
    const cy = rect ? rect.top + rect.height / 2 : H * 0.72;

    const palette = [
      "#F6D98B", // Oro brillante
      "#E8C476", // Oro victoriano
      "#FFF6DC", // Marfil champán
      "#D91B36", // Carmesí real
      "#B8172D", // Rojo rubí
      "#FFFFFF"  // Blanco puro
    ];

    const pieces = [];
    const spawnBurst = (x, y, count, angleMin, angleMax, speedMin, speedMax) => {
      for (let i = 0; i < count; i++) {
        const angle = angleMin + Math.random() * (angleMax - angleMin);
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        pieces.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 6 + Math.random() * 6,
          h: 3.5 + Math.random() * 5.5,
          color: palette[Math.floor(Math.random() * palette.length)],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.28,
          tilt: Math.random() * Math.PI * 2,
          vtilt: 0.08 + Math.random() * 0.14,
          shape: Math.random() < 0.22 ? "diamond" : "ribbon",
          alpha: 1,
          drag: 0.982 + Math.random() * 0.01
        });
      }
    };

    // Cañón central desde el botón + dos cañones laterales de premio
    spawnBurst(cx, cy, 58, -Math.PI * 0.92, -Math.PI * 0.08, 6.5, 15.5);
    spawnBurst(W * 0.06, H * 0.86, 30, -Math.PI * 0.45, -Math.PI * 0.15, 9, 17);
    spawnBurst(W * 0.94, H * 0.86, 30, -Math.PI * 0.85, -Math.PI * 0.55, 9, 17);

    const startTime = performance.now();
    const duration = 3100;

    function tick(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, W, H);
      let alive = 0;

      for (const p of pieces) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + 0.27;
        p.x += p.vx + Math.sin(p.tilt) * 0.65;
        p.y += p.vy;
        p.rot += p.vrot;
        p.tilt += p.vtilt;

        if (elapsed > duration * 0.58) {
          p.alpha = Math.max(0, 1 - (elapsed - duration * 0.58) / (duration * 0.42));
        }

        if (p.alpha > 0.01 && p.y < H + 40) {
          alive++;
          const scaleY = Math.max(0.18, Math.abs(Math.cos(p.tilt)));
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, scaleY);
          ctx.fillStyle = p.color;
          if (p.shape === "diamond") {
            ctx.beginPath();
            ctx.moveTo(0, -p.w * 0.65);
            ctx.lineTo(p.w * 0.55, 0);
            ctx.lineTo(0, p.w * 0.65);
            ctx.lineTo(-p.w * 0.55, 0);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
          ctx.restore();
        }
      }

      if (alive > 0 && elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    }

    requestAnimationFrame(tick);
  }

  // Acciones de Mesa de Regalos (copiar cuenta bancaria + lightbox + confeti al descargar QR)
  function initGiftQR(sfx) {
    const copyAccBtn = document.getElementById("btn-copy-account");
    const zoomBtn = document.getElementById("btn-zoom-qr");
    const downloadBtns = document.querySelectorAll("#btn-download-qr, .qr-lightbox-dl");
    const lightbox = document.getElementById("qr-lightbox");
    const closeBtn = document.getElementById("qr-lightbox-close");
    const accountNum = (document.getElementById("gift-account-number")?.textContent || "1311873063").trim();

    downloadBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        launchRoyalConfetti(btn);
        try {
          if (sfx) sfx.playConfettiFanfare();
        } catch (_) {}
        showToast("¡Gracias por tu regalo! Guardando QR...");
      });
    });

    if (copyAccBtn) {
      copyAccBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(accountNum)
            .then(() => showToast("Cuenta 1311873063 copiada"))
            .catch(() => showToast(`Cuenta: ${accountNum}`));
        } else {
          showToast(`Cuenta: ${accountNum}`);
        }
      });
    }

    const openLightbox = () => lightbox && lightbox.classList.add("is-open");
    const closeLightbox = () => lightbox && lightbox.classList.remove("is-open");

    if (zoomBtn) zoomBtn.addEventListener("click", openLightbox);
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Permite cambiar o comparar ambos Heroes guardados (?hero=espadas o config.heroMode)
    const params = new URLSearchParams(window.location.search);
    const heroParam = params.get("hero");
    if (heroParam === "espadas" || (heroParam !== "clasico" && cfg.heroMode === "trono-espadas")) {
      document.body.classList.add("hero-espadas");
    }

    hydrateContent();
    renderItinerary();
    initCountdown();
    initLocationActions();
    initBottomNavAnimation();

    // Partículas y chispas en la parte superior de Carta.jpg (se pausan al abrir la invitación)
    const cartaSparks = createLineSparksLayer("envelope-wrapper", "carta-sparks-canvas", {
      count: 28,
      speedMin: 1.1,
      speedMax: 2.5,
      lenMin: 14,
      lenMax: 32,
      thickMin: 1.0,
      thickMax: 2.0,
      maxAlpha: 0.9,
      topBandOnly: true,
      mixEmbers: true
    });

    // Chispas en líneas en el Hero (arrancan solo al abrir la carta y se pausan fuera de pantalla)
    const heroSparksBack = createLineSparksLayer("sec-hero", "hero-sparks-back", {
      count: 26,
      speedMin: 1.4,
      speedMax: 3.0,
      lenMin: 16,
      lenMax: 42,
      thickMin: 1.0,
      thickMax: 2.0,
      maxAlpha: 0.88,
      frontOnly: false,
      startPaused: true
    });

    const heroSparksFront = createLineSparksLayer("sec-hero", "hero-sparks-front", {
      count: 10,
      speedMin: 1.7,
      speedMax: 3.4,
      lenMin: 20,
      lenMax: 48,
      thickMin: 1.2,
      thickMax: 2.2,
      maxAlpha: 0.8,
      frontOnly: true,
      startPaused: true
    });

    // Chispas de fuego en el área "Con la bendición de Dios y de mis padres" (auto-pausa fuera de pantalla)
    const fondo1Sparks = createLineSparksLayer("fondo-uno-stage", "fondo1-sparks-canvas", {
      count: 24,
      speedMin: 1.0,
      speedMax: 2.2,
      lenMin: 14,
      lenMax: 34,
      thickMin: 1.0,
      thickMax: 2.0,
      maxAlpha: 0.84,
      frontOnly: false,
      mixEmbers: true,
      startPaused: true
    });

    const player = new RoyalMusicPlayer();
    const sfx = new RoyalSFX(player);
    initGiftQR(sfx);
    const audioFloat = document.getElementById("audio-floating-btn");
    if (audioFloat) audioFloat.addEventListener("click", () => player.toggle());

    // Micro-clic elegante en botones clave
    document.querySelectorAll(".victorian-rsvp-btn, .map-mode-btn, .loc-text-action, .nav-shortcut, .gift-action-btn, .gift-qr-frame").forEach((btn) => {
      btn.addEventListener("click", () => {
        try { sfx.playUiTick(); } catch (_) {}
      });
    });

    initCartaOpening(player, sfx, () => {
      cartaSparks.pause();
      heroSparksBack.resume();
      heroSparksFront.resume();
      initEmblemReveal(sfx);
      initTextReveals(sfx);

      const heroEl = document.getElementById("sec-hero");
      const fondo1El = document.getElementById("fondo-uno-stage");
      if ("IntersectionObserver" in window) {
        if (heroEl) {
          const heroVis = new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting;
              if (visible) {
                heroSparksBack.resume();
                heroSparksFront.resume();
              } else {
                heroSparksBack.pause();
                heroSparksFront.pause();
              }
            },
            { threshold: 0.05 }
          );
          heroVis.observe(heroEl);
        }
        if (fondo1El) {
          const f1Vis = new IntersectionObserver(
            (entries) => {
              if (entries[0]?.isIntersecting) fondo1Sparks.resume();
              else fondo1Sparks.pause();
            },
            { threshold: 0.05 }
          );
          f1Vis.observe(fondo1El);
        }
      }
    });
    initRSVP();
  });
})();
