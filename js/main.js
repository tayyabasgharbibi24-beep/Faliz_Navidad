(() => {
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  const mapRange = (val, inMin, inMax, outMin, outMax) => {
    const t = clamp((val - inMin) / (inMax - inMin), 0, 1);
    return outMin + (outMax - outMin) * t;
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeInOutCubic = (t) => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const cubicBezier = (p1x, p1y, p2x, p2y) => (t) => {
    const u = clamp(t, 0, 1);
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 12; i += 1) {
      const mid = (lo + hi) * 0.5;
      const inv = 1 - mid;
      const x = 3 * inv * inv * mid * p1x + 3 * inv * mid * mid * p2x + mid * mid * mid;
      if (x < u) lo = mid;
      else hi = mid;
    }
    const s = (lo + hi) * 0.5;
    const invS = 1 - s;
    return 3 * invS * invS * s * p1y + 3 * invS * s * s * p2y + s * s * s;
  };

  const lidEase = cubicBezier(0.22, 1.0, 0.36, 1.0);
  const cardEase = cubicBezier(0.16, 1.0, 0.3, 1.0);

  const cardRecipientEl = document.getElementById("card-recipient");
  const cardHeadlineEl = document.getElementById("card-headline");
  const cardSubtitleEl = document.getElementById("card-subtitle");

  const applyCardConfig = () => {
    const cfg = window.CARD_CONFIG || {};
    const params = new URLSearchParams(window.location.search);
    const urlName = params.get("para");
    const activeName = (urlName && urlName.trim()) ? urlName.trim() : (cfg.recipientName || "");
    const prefix = cfg.recipientPrefix ? `${cfg.recipientPrefix}: ` : "";

    if (cardRecipientEl) {
      if (activeName) {
        cardRecipientEl.textContent = `${prefix}${activeName}`;
        if (cfg.nameColor) cardRecipientEl.style.color = cfg.nameColor;
      } else {
        cardRecipientEl.style.display = "none";
      }
    }
    if (cardHeadlineEl && cfg.headline) cardHeadlineEl.textContent = cfg.headline;
    if (cardSubtitleEl && cfg.subtitle) {
      cardSubtitleEl.textContent = cfg.subtitle;
      if (cfg.accentColor) cardSubtitleEl.style.color = cfg.accentColor;
    }
  };

  applyCardConfig();

  const scrollTrack = document.getElementById("scroll-track");
  const stickyStage = document.getElementById("sticky-stage");
  const progressFill = document.getElementById("progress-fill");
  const chapterLabel = document.getElementById("chapter-label");
  const scrollCue = document.getElementById("scroll-cue");
  const pageFooterCredit = document.getElementById("page-footer-credit");

  const cross3dStage = document.getElementById("cross-3d-stage");
  const cross3dRig = document.getElementById("cross-3d-rig");
  const distantHills = document.getElementById("distant-hills");
  const houseLeft = document.getElementById("house-left");
  const houseRight = document.getElementById("house-right");
  const villageLife = document.getElementById("village-life");
  const treeLayer = document.getElementById("tree-layer");
  const treeHalo = document.getElementById("tree-halo");
  const treeStar = document.getElementById("tree-star");
  const charLeft = document.getElementById("char-left");
  const charRight = document.getElementById("char-right");
  const charLeftArm = document.getElementById("char-left-arm");
  const charRightArm = document.getElementById("char-right-arm");

  const garlands = Array.from(document.querySelectorAll(".garland-wire"));
  const lights = Array.from(document.querySelectorAll(".tree-light"));
  const ornaments = Array.from(document.querySelectorAll(".ornament"));

  const santaSkyLayer = document.getElementById("santa-sky-layer");
  const santaDropArm = document.getElementById("santa-drop-arm");
  const santaSleighGift = document.getElementById("santa-sleigh-gift");
  const giftStage = document.getElementById("gift-stage");
  const giftChute = document.getElementById("gift-chute");
  const giftSnowPuff = document.getElementById("gift-snow-puff");
  const giftLid = document.getElementById("gift-lid");
  const bowLeft = document.getElementById("bow-left");
  const bowRight = document.getElementById("bow-right");
  const bowKnot = document.getElementById("bow-knot");
  const ribbonTailL = document.getElementById("ribbon-tail-l");
  const ribbonTailR = document.getElementById("ribbon-tail-r");
  const giftGlowCore = document.getElementById("gift-glow-core");

  const stageDimmer = document.getElementById("stage-dimmer");
  const cardScene = document.getElementById("card-scene");
  const cardWrapper = document.getElementById("card-wrapper");
  const scratchBox = document.getElementById("scratch-box");
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchHint = document.getElementById("scratch-hint");
  const closeBtnWrap = document.getElementById("close-btn-wrap");
  const closeCardBtn = document.getElementById("close-card-btn");
  const backSceneBtn = document.getElementById("back-scene-btn");

  const audioToggle = document.getElementById("audio-toggle");
  const audioLabel = document.getElementById("audio-label");

  let audioCtx = null;
  let masterGain = null;
  let musicBus = null;
  let audioOn = false;
  let musicTimer = null;
  let noteIndex = 0;

  const songScore = [
    [523.25, 0.9, 349.23, 261.63],
    [587.33, 0.3, 0, 0],
    [523.25, 0.6, 0, 0],
    [440.00, 1.8, 0, 0],
    [523.25, 0.9, 349.23, 261.63],
    [587.33, 0.3, 0, 0],
    [523.25, 0.6, 0, 0],
    [440.00, 1.8, 0, 0],
    [783.99, 1.2, 392.00, 293.66],
    [783.99, 0.6, 0, 0],
    [659.25, 1.8, 0, 0],
    [698.46, 1.2, 349.23, 261.63],
    [698.46, 0.6, 0, 0],
    [523.25, 1.8, 0, 0],
    [587.33, 1.2, 466.16, 293.66],
    [587.33, 0.6, 0, 0],
    [698.46, 0.9, 0, 0],
    [659.25, 0.3, 0, 0],
    [587.33, 0.6, 0, 0],
    [523.25, 0.9, 349.23, 261.63],
    [587.33, 0.3, 0, 0],
    [523.25, 0.6, 0, 0],
    [440.00, 1.8, 0, 0],
    [783.99, 1.2, 392.00, 329.63],
    [783.99, 0.6, 0, 0],
    [932.33, 0.9, 0, 0],
    [783.99, 0.3, 0, 0],
    [659.25, 0.6, 0, 0],
    [698.46, 1.8, 349.23, 261.63],
    [880.00, 1.8, 0, 0],
    [698.46, 0.6, 349.23, 261.63],
    [523.25, 0.6, 0, 0],
    [440.00, 0.6, 0, 0],
    [523.25, 0.9, 392.00, 261.63],
    [466.16, 0.3, 0, 0],
    [392.00, 0.6, 0, 0],
    [349.23, 2.2, 349.23, 174.61]
  ];

  const initAudio = () => {
    if (audioCtx) return;
    const AudioContextRef = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextRef) return;
    audioCtx = new AudioContextRef();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(audioCtx.destination);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2000;
    filter.connect(masterGain);

    const delay = audioCtx.createDelay(1.0);
    delay.delayTime.value = 0.4;
    const feedback = audioCtx.createGain();
    feedback.gain.value = 0.28;
    const delayFilter = audioCtx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 1300;

    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delayFilter.connect(filter);

    musicBus = audioCtx.createGain();
    musicBus.gain.value = 0.66;
    musicBus.connect(filter);
    musicBus.connect(delay);
  };

  const playTone = (freq, duration, isPad) => {
    if (!audioCtx || !musicBus || freq <= 0) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = isPad ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = audioCtx.createGain();
    overGain.gain.value = isPad ? 0.045 : 0.15;

    const peak = isPad ? 0.05 : 0.135;
    const attack = isPad ? 0.16 : 0.018;
    const release = Math.max(duration * 1.15, isPad ? 1.35 : 0.72);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + release);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(musicBus);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + release + 0.05);
    overtone.stop(now + release + 0.05);
  };

  const scheduleNextNote = () => {
    if (!audioOn || !audioCtx) return;
    const item = songScore[noteIndex % songScore.length];
    noteIndex = (noteIndex + 1) % songScore.length;

    playTone(item[0], item[1], false);
    if (item[2] > 0) playTone(item[2], item[1] * 1.8, true);
    if (item[3] > 0) playTone(item[3], item[1] * 1.8, true);

    musicTimer = window.setTimeout(scheduleNextNote, item[1] * 780);
  };

  const setAudioState = (enabled) => {
    initAudio();
    if (!audioCtx) return;
    audioOn = enabled;
    audioToggle.classList.toggle("is-on", audioOn);
    audioToggle.setAttribute("aria-pressed", String(audioOn));
    audioLabel.textContent = audioOn ? "Música: ON" : "Música: OFF";

    const now = audioCtx.currentTime;
    if (audioOn) {
      if (audioCtx.state === "suspended") audioCtx.resume();
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.linearRampToValueAtTime(0.48, now + 0.45);
      if (musicTimer) window.clearTimeout(musicTimer);
      scheduleNextNote();
    } else {
      if (musicTimer) {
        window.clearTimeout(musicTimer);
        musicTimer = null;
      }
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    }
  };

  audioToggle.addEventListener("click", () => {
    setAudioState(!audioOn);
  });

  garlands.forEach((path) => {
    const len = path.getTotalLength();
    path.dataset.len = String(len);
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
  });

  const skyCanvas = document.getElementById("sky-canvas");
  const skyCtx = skyCanvas.getContext("2d");
  let skyW = 0;
  let skyH = 0;
  let stars = [];
  let flakes = [];
  let stardust = [];
  let fireworkParticles = [];
  let crossFinaleActive = false;
  let crossTarget = 0;
  let crossCurrent = 0;
  let nextFireworkAt = 0;

  const createAtmosphere = () => {
    const starCount = skyW < 768 ? 64 : 112;
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * skyW,
      y: Math.random() * skyH * 0.72,
      r: 0.6 + Math.random() * 1.45,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.9,
      gold: Math.random() > 0.62
    }));

    const flakeCount = skyW < 768 ? 54 : 88;
    flakes = Array.from({ length: flakeCount }, () => {
      const depth = 0.3 + Math.random() * 0.7;
      return {
        x: Math.random() * skyW,
        y: Math.random() * skyH,
        r: 0.9 + depth * 2.0,
        speedY: 16 + depth * 32,
        driftFreq: 0.4 + Math.random() * 0.9,
        driftAmp: 6 + depth * 14,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.18 + depth * 0.56,
        depth
      };
    });
  };

  const resizeSky = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    skyW = window.innerWidth;
    skyH = window.innerHeight;
    skyCanvas.width = Math.floor(skyW * dpr);
    skyCanvas.height = Math.floor(skyH * dpr);
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createAtmosphere();
  };

  const emitStardust = (x, y) => {
    for (let i = 0; i < 2; i += 1) {
      stardust.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 12,
        vx: -24 - Math.random() * 34,
        vy: -12 + (Math.random() - 0.5) * 18,
        r: 1.1 + Math.random() * 2.1,
        life: 1.0
      });
    }
    if (stardust.length > 90) {
      stardust.splice(0, stardust.length - 90);
    }
  };

  const fireworkPalettes = [
    ["246, 224, 165", "212, 168, 86"],
    ["255, 245, 220", "232, 207, 150"],
    ["214, 165, 92", "248, 228, 178"]
  ];

  const spawnFirework = (cx, cy) => {
    const palette = fireworkPalettes[Math.floor(Math.random() * fireworkPalettes.length)];
    const count = skyW < 768 ? 36 : 54;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 72 + Math.random() * 145;
      fireworkParticles.push({
        x: cx,
        y: cy,
        px: cx,
        py: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.2 + Math.random() * 1.6,
        life: 1.0,
        decay: 0.56 + Math.random() * 0.3,
        rgb: i % 3 === 0 ? palette[1] : palette[0]
      });
    }
    if (fireworkParticles.length > 360) {
      fireworkParticles.splice(0, fireworkParticles.length - 360);
    }
  };

  const scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
  let scratchInitialized = false;
  let isRevealed = false;
  let isScratching = false;
  let lastPoint = null;
  let scratchW = 0;
  let scratchH = 0;
  let strokeStepCount = 0;

  const paintGoldFoil = (w, h) => {
    const grad = scratchCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#B38B44");
    grad.addColorStop(0.24, "#DFC180");
    grad.addColorStop(0.48, "#C5A059");
    grad.addColorStop(0.72, "#E8CE93");
    grad.addColorStop(1, "#A67F39");
    scratchCtx.globalCompositeOperation = "source-over";
    scratchCtx.fillStyle = grad;
    scratchCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < 380; i += 1) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const len = 18 + Math.random() * 55;
      scratchCtx.strokeStyle = i % 2 === 0 ? "rgba(255, 245, 214, 0.14)" : "rgba(116, 84, 29, 0.12)";
      scratchCtx.lineWidth = 0.8 + Math.random() * 1.1;
      scratchCtx.beginPath();
      scratchCtx.moveTo(sx, sy);
      scratchCtx.lineTo(sx + len, sy - len * 0.25);
      scratchCtx.stroke();
    }

    for (let i = 0; i < 650; i += 1) {
      const px = Math.random() * w;
      const py = Math.random() * h;
      scratchCtx.fillStyle = i % 3 === 0 ? "rgba(255, 250, 232, 0.18)" : "rgba(95, 68, 22, 0.12)";
      scratchCtx.fillRect(px, py, 1.4, 1.4);
    }

    scratchCtx.strokeStyle = "rgba(110, 79, 25, 0.3)";
    scratchCtx.lineWidth = 1;
    scratchCtx.strokeRect(8, 8, w - 16, h - 16);

    scratchCtx.fillStyle = "rgba(92, 65, 19, 0.65)";
    scratchCtx.font = "600 11px Helvetica Neue, system-ui, sans-serif";
    scratchCtx.textAlign = "center";
    scratchCtx.textBaseline = "middle";
    scratchCtx.fillText("RASCA AQUÍ", w * 0.5, h * 0.5);
  };

  const setupScratchCanvas = () => {
    const w = Math.round(scratchBox.offsetWidth);
    const h = Math.round(scratchBox.offsetHeight);
    if (w < 10 || h < 10) return;

    if (scratchInitialized && Math.abs(w - scratchW) < 4 && Math.abs(h - scratchH) < 4) return;

    let snapshot = null;
    if (scratchInitialized && scratchW > 0 && scratchH > 0) {
      snapshot = document.createElement("canvas");
      snapshot.width = scratchW;
      snapshot.height = scratchH;
      snapshot.getContext("2d").drawImage(scratchCanvas, 0, 0, scratchW, scratchH);
    }

    scratchW = w;
    scratchH = h;
    scratchCanvas.width = w;
    scratchCanvas.height = h;

    if (snapshot) {
      scratchCtx.globalCompositeOperation = "source-over";
      scratchCtx.drawImage(snapshot, 0, 0, w, h);
    } else {
      paintGoldFoil(w, h);
    }
    scratchInitialized = true;
    scratchBox.classList.add("is-scratch-ready");
  };

  const stampBrush = (x, y) => {
    const radius = Math.max(18, Math.min(scratchW, scratchH) * 0.115);
    scratchCtx.globalCompositeOperation = "destination-out";

    const softGrad = scratchCtx.createRadialGradient(x, y, radius * 0.28, x, y, radius);
    softGrad.addColorStop(0, "rgba(0, 0, 0, 1)");
    softGrad.addColorStop(0.68, "rgba(0, 0, 0, 0.88)");
    softGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

    scratchCtx.fillStyle = softGrad;
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, radius, 0, Math.PI * 2);
    scratchCtx.fill();

    for (let i = 0; i < 3; i += 1) {
      const ox = x + (Math.random() - 0.5) * radius * 0.65;
      const oy = y + (Math.random() - 0.5) * radius * 0.65;
      scratchCtx.beginPath();
      scratchCtx.arc(ox, oy, radius * 0.36, 0, Math.PI * 2);
      scratchCtx.fill();
    }
  };

  const getCanvasPoint = (e) => {
    const rect = scratchCanvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (scratchW / rect.width),
      y: (e.clientY - rect.top) * (scratchH / rect.height)
    };
  };

  const checkScratchedRatio = () => {
    if (isRevealed || !scratchInitialized) return;
    const imgData = scratchCtx.getImageData(0, 0, scratchW, scratchH).data;
    const step = 6;
    let total = 0;
    let cleared = 0;
    for (let y = 0; y < scratchH; y += step) {
      for (let x = 0; x < scratchW; x += step) {
        const idx = (y * scratchW + x) * 4 + 3;
        total += 1;
        if (imgData[idx] < 120) cleared += 1;
      }
    }
    if (total > 0 && cleared / total >= 0.5) {
      isRevealed = true;
      scratchCanvas.classList.add("is-revealed");
      scratchHint.textContent = "Con los mejores deseos para estas fiestas";
      closeBtnWrap.classList.add("is-ready");
    }
  };

  scratchCanvas.addEventListener("pointerdown", (e) => {
    if (isRevealed) return;
    scratchCanvas.setPointerCapture(e.pointerId);
    isScratching = true;
    const pt = getCanvasPoint(e);
    lastPoint = pt;
    stampBrush(pt.x, pt.y);
    strokeStepCount += 1;
    if (strokeStepCount % 5 === 0) checkScratchedRatio();
  });

  scratchCanvas.addEventListener("pointermove", (e) => {
    if (!isScratching || isRevealed) return;
    const pt = getCanvasPoint(e);
    if (lastPoint) {
      const dx = pt.x - lastPoint.x;
      const dy = pt.y - lastPoint.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 6));
      for (let i = 1; i <= steps; i += 1) {
        const ix = lastPoint.x + (dx * i) / steps;
        const iy = lastPoint.y + (dy * i) / steps;
        stampBrush(ix, iy);
      }
    } else {
      stampBrush(pt.x, pt.y);
    }
    lastPoint = pt;
    strokeStepCount += 1;
    if (strokeStepCount % 6 === 0) checkScratchedRatio();
  });

  const endScratch = () => {
    if (!isScratching) return;
    isScratching = false;
    lastPoint = null;
    checkScratchedRatio();
  };

  scratchCanvas.addEventListener("pointerup", endScratch);
  scratchCanvas.addEventListener("pointercancel", endScratch);

  closeCardBtn.addEventListener("click", () => {
    crossFinaleActive = true;
    crossTarget = 1;

    stickyStage.classList.add("is-cross-active");
    cross3dStage.classList.add("is-showing-text");
    cardScene.classList.add("is-closed");
    backSceneBtn.classList.add("is-visible");
    stageDimmer.style.opacity = 0;
    pageFooterCredit.classList.add("is-visible");
    pageFooterCredit.classList.add("is-on-snow");
    chapterLabel.textContent = "V · Luz Celestial";

    spawnFirework(skyW * 0.2, skyH * 0.22);
    spawnFirework(skyW * 0.8, skyH * 0.2);
    nextFireworkAt = performance.now() + 620;
  });

  backSceneBtn.addEventListener("click", () => {
    crossFinaleActive = false;
    crossTarget = 0;

    stickyStage.classList.remove("is-cross-active");
    cross3dStage.classList.remove("is-showing-text");
    cardScene.classList.remove("is-closed");
    backSceneBtn.classList.remove("is-visible");
    pageFooterCredit.classList.remove("is-on-snow");
  });

  let targetProgress = 0;
  let currentProgress = 0;
  let lastScrollProgress = 0;
  let lastDustEmit = 0;

  const updateScrollTarget = () => {
    const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
    targetProgress = clamp(window.scrollY / maxScroll, 0, 1);
  };

  const renderCross3D = (t, elapsed) => {
    if (t <= 0.002) {
      cross3dStage.style.opacity = 0;
      return;
    }
    const isMobile = window.innerWidth < 768;
    const baseScale = isMobile ? 0.72 : 0.72;
    const easeT = easeOutCubic(t);
    const dropY = (1 - easeT) * -280;
    const scale = baseScale * (0.76 + easeT * 0.24);
    const swayY = Math.sin(elapsed * 0.85) * 14 * easeT;
    const tiltX = 4 + Math.cos(elapsed * 0.6) * 3 * easeT;

    cross3dStage.style.opacity = clamp(t * 1.4, 0, 1);
    cross3dRig.style.transform = `translate3d(0, ${dropY}px, 0) scale(${scale}) rotateX(${tiltX}deg) rotateY(${swayY}deg)`;
  };

  const renderScene = (p, now) => {
    progressFill.style.width = `${(p * 100).toFixed(2)}%`;

    if (crossFinaleActive) {
      chapterLabel.textContent = "V · Luz Celestial";
      scrollCue.classList.add("is-hidden");

      distantHills.style.opacity = 0.92;
      houseLeft.style.opacity = 0.9;
      houseRight.style.opacity = 0.9;
      villageLife.style.opacity = 0.94;
      houseLeft.style.transform = "translate3d(0, 0, 0) scale(1)";
      houseRight.style.transform = "translate3d(0, 0, 0) scale(1)";

      treeLayer.style.opacity = 0.92;
      treeLayer.style.transform = "translate3d(-50%, 54px, 0) scale(0.66)";
      treeStar.style.opacity = 1;
      treeStar.style.transform = "translate(180px, 32px) scale(1)";
      treeHalo.style.opacity = 0.95;

      charLeft.style.opacity = 0.88;
      charRight.style.opacity = 0.88;
      santaSkyLayer.style.transform = "translate3d(-9999px, 0, 0)";
      giftStage.style.visibility = "hidden";
      stageDimmer.style.opacity = 0;

      garlands.forEach((path) => {
        path.style.strokeDashoffset = "0";
      });
      lights.forEach((light) => {
        light.querySelector(".bulb-glow").style.opacity = 1;
        light.querySelector(".bulb-core").style.opacity = 1;
      });
      ornaments.forEach((orn) => {
        orn.style.opacity = 1;
        orn.style.transform = "scale(1) rotate(0deg)";
      });
      return;
    }

    if (p < 0.35) {
      chapterLabel.textContent = "I · El Árbol de Navidad";
    } else if (p < 0.63) {
      chapterLabel.textContent = "II · Santa Claus en el Cielo";
    } else if (p < 0.85) {
      chapterLabel.textContent = "III · El Regalo";
    } else {
      chapterLabel.textContent = "IV · Tu Mensaje";
    }

    if (p > 0.04) {
      scrollCue.classList.add("is-hidden");
    } else {
      scrollCue.classList.remove("is-hidden");
    }

    const isMobile = window.innerWidth < 768;
    const approach = easeInOutCubic(mapRange(p, 0.02, 0.23, 0, 1));
    const admireBack = easeInOutCubic(mapRange(p, 0.29, 0.38, 0, 1));
    const charFade = 1 - easeInOutCubic(mapRange(p, 0.33, 0.42, 0, 1));
    const maxSlide = isMobile ? 22 : 52;
    const slideX = approach * maxSlide - admireBack * (maxSlide * 0.45);
    const stepBob = Math.abs(Math.sin(p * 36)) * 4 * (1 - admireBack) * approach;

    charLeft.style.opacity = charFade;
    charRight.style.opacity = charFade;
    charLeft.style.transform = `translate3d(${slideX}px, ${-stepBob}px, 0)`;
    charRight.style.transform = `translate3d(${-slideX}px, ${-stepBob}px, 0)`;

    const armLift = Math.sin(clamp(mapRange(p, 0.04, 0.31, 0, Math.PI * 2), 0, Math.PI * 2)) * 18 - approach * 22 + admireBack * 18;
    charLeftArm.style.transform = `rotate(${armLift}deg)`;
    charRightArm.style.transform = `rotate(${-armLift}deg)`;

    garlands.forEach((path, idx) => {
      const len = parseFloat(path.dataset.len || "100");
      const start = 0.03 + idx * 0.026;
      const drawT = easeOutCubic(mapRange(p, start, start + 0.08, 0, 1));
      path.style.strokeDashoffset = `${len * (1 - drawT)}`;
    });

    lights.forEach((light, idx) => {
      const start = 0.05 + (idx / lights.length) * 0.2;
      const glowT = easeOutCubic(mapRange(p, start, start + 0.045, 0, 1));
      const glowCircle = light.querySelector(".bulb-glow");
      const coreCircle = light.querySelector(".bulb-core");
      glowCircle.style.opacity = glowT;
      coreCircle.style.opacity = 0.14 + glowT * 0.86;
    });

    ornaments.forEach((orn, idx) => {
      const start = 0.08 + (idx / ornaments.length) * 0.2;
      const t = easeOutCubic(mapRange(p, start, start + 0.055, 0, 1));
      const swing = Math.sin(t * Math.PI * 2.2) * (1 - t) * 16;
      const scale = 0.2 + t * 0.8;
      orn.style.opacity = t;
      orn.style.transform = `scale(${scale}) rotate(${swing}deg)`;
    });

    const starT = easeOutCubic(mapRange(p, 0.26, 0.33, 0, 1));
    const starY = (1 - starT) * -28;
    const starScale = 0.4 + starT * 0.6;
    treeStar.style.opacity = starT;
    treeStar.style.transform = `translate(180px, ${32 + starY}px) scale(${starScale})`;
    treeHalo.style.opacity = starT * 0.95;
    treeHalo.style.transform = `translateX(-50%) scale(${0.7 + starT * 0.4})`;

    const treeRecede = easeInOutCubic(mapRange(p, 0.42, 0.65, 0, 1));
    const treeScale = 1 - treeRecede * 0.18;
    const treeShiftY = -treeRecede * 22;
    const treeFadeOut = 1 - easeInOutCubic(mapRange(p, 0.64, 0.78, 0, 1));
    treeLayer.style.transform = `translate3d(-50%, ${treeShiftY}px, 0) scale(${treeScale})`;
    treeLayer.style.opacity = treeFadeOut;

    const bgFade = 1 - easeInOutCubic(mapRange(p, 0.62, 0.78, 0, 1));
    distantHills.style.opacity = bgFade;
    houseLeft.style.opacity = bgFade;
    houseRight.style.opacity = bgFade;
    villageLife.style.opacity = bgFade;
    houseLeft.style.transform = `translate3d(0, ${-treeRecede * 8}px, 0) scale(${1 - treeRecede * 0.06})`;
    houseRight.style.transform = `translate3d(0, ${-treeRecede * 8}px, 0) scale(${1 - treeRecede * 0.06})`;

    const flyT = clamp(mapRange(p, 0.34, 0.64, 0, 1), 0, 1);
    const santaVisible = p >= 0.34 && p <= 0.64;

    const sleighW = isMobile ? Math.min(skyW * 0.76, 310) : Math.min(skyW * 0.74, 520);
    const p0x = -sleighW * 1.15;
    const p0y = skyH * 0.14;
    const p1x = skyW * 0.5;
    const p1y = skyH * 0.44;
    const p2x = skyW + sleighW * 1.15;
    const p2y = skyH * 0.1;

    const invF = 1 - flyT;
    const flightX = invF * invF * p0x + 2 * invF * flyT * p1x + flyT * flyT * p2x;
    const flightY = invF * invF * p0y + 2 * invF * flyT * p1y + flyT * flyT * p2y;

    const dx = 2 * invF * (p1x - p0x) + 2 * flyT * (p2x - p1x);
    const dy = 2 * invF * (p1y - p0y) + 2 * flyT * (p2y - p1y);
    const pitch = clamp((Math.atan2(dy, dx) * 180) / Math.PI, -20, 20);
    const flightScale = 0.72 + Math.sin(flyT * Math.PI) * 0.3;

    if (santaVisible) {
      santaSkyLayer.style.transform = `translate3d(${flightX - sleighW * 0.32}px, ${flightY - 60}px, 0) rotate(${pitch}deg) scale(${flightScale})`;
    } else {
      santaSkyLayer.style.transform = "translate3d(-9999px, 0, 0)";
    }

    const armExtend = Math.sin(clamp(mapRange(p, 0.44, 0.505, 0, Math.PI), 0, Math.PI));
    santaDropArm.style.transform = `rotate(${-armExtend * 38}deg)`;
    santaSleighGift.style.display = p >= 0.475 ? "none" : "block";

    if (santaVisible && Math.abs(p - lastScrollProgress) > 0.0002 && now - lastDustEmit > 28) {
      emitStardust(flightX - sleighW * 0.15, flightY + 10);
      lastDustEmit = now;
    }

    const dropStartP = 0.475;
    const dropEndP = 0.565;
    const bounceEndP = 0.605;
    const relT = (dropStartP - 0.34) / (0.64 - 0.34);
    const invRel = 1 - relT;
    const relFlightX = invRel * invRel * p0x + 2 * invRel * relT * p1x + relT * relT * p2x;
    const relFlightY = invRel * invRel * p0y + 2 * invRel * relT * p1y + relT * relT * p2y;
    const releaseX = (relFlightX - sleighW * 0.13) - skyW * 0.5;
    const releaseY = (relFlightY - 20) - skyH * 0.74;

    const giftActive = p >= dropStartP && p <= 0.89;
    giftStage.style.visibility = giftActive ? "visible" : "hidden";

    if (giftActive) {
      let gx = 0;
      let gy = 0;
      let gScaleX = 1;
      let gScaleY = 1;
      let gRotate = 0;
      let chuteScaleY = 0;
      let chuteOpacity = 0;
      let puffOpacity = 0;
      let puffScale = 0.6;

      if (p < dropEndP) {
        const fT = clamp(mapRange(p, dropStartP, dropEndP, 0, 1), 0, 1);
        const horizT = easeOutCubic(fT);
        const gravT = fT * fT;
        gx = releaseX * (1 - horizT);
        gy = releaseY * (1 - gravT);
        const baseScale = 0.24 + fT * 0.58;
        gScaleX = baseScale;
        gScaleY = baseScale;
        gRotate = Math.sin(fT * Math.PI * 3) * (1 - fT) * 14;
        chuteScaleY = Math.sin(clamp(fT / 0.85, 0, 1) * Math.PI);
        chuteOpacity = fT < 0.9 ? 1 : 0;
      } else if (p < bounceEndP) {
        const bT = clamp(mapRange(p, dropEndP, bounceEndP, 0, 1), 0, 1);
        const squash = Math.sin(bT * Math.PI);
        const hop = Math.max(0, Math.sin(bT * Math.PI * 2 - 0.45)) * (1 - bT) * 20;
        gy = -hop;
        gScaleX = 0.82 * (1 + squash * 0.15);
        gScaleY = 0.82 * (1 - squash * 0.15);
        puffOpacity = Math.sin(bT * Math.PI) * 0.9;
        puffScale = 0.65 + bT * 0.72;
      } else {
        const giftZoom = easeInOutCubic(mapRange(p, bounceEndP, 0.68, 0, 1));
        const giftLower = easeInOutCubic(mapRange(p, 0.79, 0.89, 0, 1));
        const settledScale = 0.82 + giftZoom * 0.36;
        gScaleX = settledScale;
        gScaleY = settledScale;
        gy = giftLower * 310;
      }

      giftStage.style.transform = `translate3d(calc(-50% + ${gx.toFixed(1)}px), ${gy.toFixed(1)}px, 0) scale(${gScaleX.toFixed(3)}, ${gScaleY.toFixed(3)}) rotate(${gRotate.toFixed(2)}deg)`;
      giftChute.style.opacity = chuteOpacity;
      giftChute.style.transform = `scaleY(${Math.max(0, chuteScaleY).toFixed(3)})`;
      giftSnowPuff.style.opacity = puffOpacity.toFixed(3);
      giftSnowPuff.style.transform = `scale(${puffScale.toFixed(3)})`;
    }

    const untieT = easeOutCubic(mapRange(p, 0.62, 0.69, 0, 1));
    bowLeft.style.transform = `translate(${-untieT * 18}px, ${untieT * 6}px) rotate(${-untieT * 32}deg) scaleX(${1 - untieT * 0.4})`;
    bowLeft.style.opacity = 1 - untieT;
    bowRight.style.transform = `translate(${untieT * 18}px, ${untieT * 6}px) rotate(${untieT * 32}deg) scaleX(${1 - untieT * 0.4})`;
    bowRight.style.opacity = 1 - untieT;
    bowKnot.style.transform = `scale(${1 - untieT * 0.65})`;
    bowKnot.style.opacity = 1 - untieT;
    ribbonTailL.style.transform = `translate(${-untieT * 14}px, ${untieT * 14}px) rotate(${-untieT * 24}deg)`;
    ribbonTailL.style.opacity = 1 - untieT;
    ribbonTailR.style.transform = `translate(${untieT * 14}px, ${untieT * 14}px) rotate(${untieT * 24}deg)`;
    ribbonTailR.style.opacity = 1 - untieT;

    const lidT = lidEase(mapRange(p, 0.68, 0.78, 0, 1));
    giftLid.style.transform = `translate(${-lidT * 14}px, ${-lidT * 36}px) rotate(${-lidT * 34}deg)`;

    const glowBurstT = easeOutCubic(mapRange(p, 0.70, 0.80, 0, 1));
    const glowFade = 1 - easeInOutCubic(mapRange(p, 0.80, 0.88, 0, 1));
    giftGlowCore.style.opacity = glowBurstT * glowFade;
    giftGlowCore.style.transform = `translate(-50%, -50%) scale(${0.4 + glowBurstT * 1.15})`;

    const dimT = easeInOutCubic(mapRange(p, 0.76, 0.88, 0, 1));
    stageDimmer.style.opacity = dimT;

    const cardT = cardEase(mapRange(p, 0.75, 0.88, 0, 1));
    const cardScale = 0.46 + cardT * 0.54;
    const cardY = (1 - cardT) * 145;
    const cardRotate = (1 - cardT) * -3.5;

    if (p >= 0.72 && !scratchInitialized) {
      setupScratchCanvas();
    }

    cardScene.style.opacity = mapRange(p, 0.75, 0.81, 0, 1);
    cardWrapper.style.transform = `translate3d(0, ${cardY}px, 0) scale(${cardScale}) rotate(${cardRotate}deg)`;

    if (p >= 0.85) {
      cardScene.classList.add("is-interactive");
      pageFooterCredit.classList.add("is-visible");
      pageFooterCredit.classList.remove("is-on-snow");
      if (!scratchInitialized) setupScratchCanvas();
    } else {
      cardScene.classList.remove("is-interactive");
      pageFooterCredit.classList.remove("is-visible");
    }
  };

  let lastFrameTime = performance.now();

  const animate = (now) => {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    const lerpFactor = 1 - Math.pow(1 - 0.095, dt * 60);
    currentProgress += (targetProgress - currentProgress) * lerpFactor;
    if (Math.abs(targetProgress - currentProgress) < 0.00015) {
      currentProgress = targetProgress;
    }

    const crossLerp = 1 - Math.pow(1 - 0.04, dt * 60);
    crossCurrent += (crossTarget - crossCurrent) * crossLerp;

    const scrollDelta = currentProgress - lastScrollProgress;
    const elapsed = now * 0.001;

    skyCtx.clearRect(0, 0, skyW, skyH);

    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      const tw = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fillStyle = s.gold
        ? `rgba(232, 207, 150, ${tw * 0.88})`
        : `rgba(247, 243, 235, ${tw * 0.78})`;
      skyCtx.fill();
    }

    for (let i = stardust.length - 1; i >= 0; i -= 1) {
      const d = stardust[i];
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.life -= dt * 1.15;
      if (d.life <= 0) {
        stardust.splice(i, 1);
      } else {
        skyCtx.beginPath();
        skyCtx.arc(d.x, d.y, d.r * d.life, 0, Math.PI * 2);
        skyCtx.fillStyle = `rgba(242, 198, 114, ${d.life * 0.85})`;
        skyCtx.fill();
      }
    }

    if (crossFinaleActive && now >= nextFireworkAt) {
      const fx = skyW * (0.14 + Math.random() * 0.72);
      const fy = skyH * (0.12 + Math.random() * 0.28);
      spawnFirework(fx, fy);
      nextFireworkAt = now + 700 + Math.random() * 520;
    }

    for (let i = fireworkParticles.length - 1; i >= 0; i -= 1) {
      const p = fireworkParticles[i];
      p.px = p.x;
      p.py = p.y;
      p.vx *= 0.975;
      p.vy = p.vy * 0.975 + 68 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= p.decay * dt;

      if (p.life <= 0) {
        fireworkParticles.splice(i, 1);
      } else {
        skyCtx.strokeStyle = `rgba(${p.rgb}, ${p.life * 0.72})`;
        skyCtx.lineWidth = p.r;
        skyCtx.beginPath();
        skyCtx.moveTo(p.px, p.py);
        skyCtx.lineTo(p.x, p.y);
        skyCtx.stroke();

        skyCtx.beginPath();
        skyCtx.arc(p.x, p.y, p.r * 0.95, 0, Math.PI * 2);
        skyCtx.fillStyle = `rgba(${p.rgb}, ${p.life})`;
        skyCtx.fill();
      }
    }

    for (let i = 0; i < flakes.length; i += 1) {
      const f = flakes[i];
      f.y += f.speedY * dt + Math.abs(scrollDelta) * 260 * f.depth;
      f.x += Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp * dt;

      if (f.y > skyH + 8) {
        f.y = -8;
        f.x = Math.random() * skyW;
      }
      if (f.x > skyW + 8) f.x = -8;
      if (f.x < -8) f.x = skyW + 8;

      skyCtx.beginPath();
      skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      skyCtx.fillStyle = `rgba(247, 243, 235, ${f.alpha})`;
      skyCtx.fill();
    }

    renderScene(currentProgress, now);
    renderCross3D(crossCurrent, elapsed);
    lastScrollProgress = currentProgress;
    window.requestAnimationFrame(animate);
  };

  window.addEventListener("scroll", updateScrollTarget, { passive: true });
  window.addEventListener("resize", () => {
    resizeSky();
    if (scratchInitialized) setupScratchCanvas();
    updateScrollTarget();
  });

  resizeSky();
  setupScratchCanvas();
  updateScrollTarget();
  renderScene(0, performance.now());
  window.requestAnimationFrame(animate);
})();
