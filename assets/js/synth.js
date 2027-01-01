/* ==========================================================================
   Web Audio Synthesizer & HiDPI OLED Waveform Scope
   Powers the interactive keycaps (P-I-Y-U-S-H), melody demo & UI click ticks.
   ========================================================================== */

window.PortfolioSynth = (() => {
  // Pentatonic C-major scale mapped to 6 keycaps (sounds harmonious in any order!)
  const NOTES = [
    { label: "C4", freq: 261.63 },
    { label: "D4", freq: 293.66 },
    { label: "E4", freq: 329.63 },
    { label: "G4", freq: 392.00 },
    { label: "A4", freq: 440.00 },
    { label: "C5", freq: 523.25 }
  ];

  const VOICES = {
    warm: { label: "Warm", type: "triangle", overtone: 0.14, cutoff: 2600, decay: 0.55 },
    chiptune: { label: "Chip", type: "square", overtone: 0.0, cutoff: 2200, decay: 0.28 },
    rhodes: { label: "Rhodes", type: "sine", overtone: 0.28, cutoff: 3400, decay: 0.85 },
    lofi: { label: "Lo-Fi", type: "sawtooth", overtone: 0.08, cutoff: 950, decay: 0.62 }
  };

  let ctx = null;
  let analyser = null;
  let compressor = null;
  let dataArray = null;
  let master = null;
  let enabled = true;
  let voiceKey = "warm";
  let scopeCanvas = null;
  let scopeCtx = null;
  let rafId = null;
  let quietFrames = 0;

  function ensureAudio() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.68;

      // Soft limiter so rapid chords/mashing never clip
      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(6, ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, ctx.currentTime);
      compressor.release.setValueAtTime(0.12, ctx.currentTime);

      analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.82;
      dataArray = new Uint8Array(analyser.fftSize);

      master.connect(compressor);
      compressor.connect(analyser);
      analyser.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playNote(index) {
    const note = NOTES[index % NOTES.length];
    if (!enabled) return note;

    const ac = ensureAudio();
    if (!ac) return note;

    const voice = VOICES[voiceKey] || VOICES.warm;
    const now = ac.currentTime;

    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(voice.cutoff, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(260, voice.cutoff * 0.28), now + voice.decay);

    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.28, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, now + voice.decay);

    const osc = ac.createOscillator();
    osc.type = voice.type;
    osc.frequency.setValueAtTime(note.freq, now);
    osc.connect(filter);

    if (voice.overtone > 0) {
      const sub = ac.createOscillator();
      const subGain = ac.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(note.freq * 2, now);
      subGain.gain.value = voice.overtone;
      sub.connect(subGain).connect(filter);
      sub.start(now);
      sub.stop(now + voice.decay + 0.04);
    }

    filter.connect(env).connect(master);
    osc.start(now);
    osc.stop(now + voice.decay + 0.04);

    startScopeLoop();
    return note;
  }

  function playTick() {
    if (!enabled || !ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.032);
    g.gain.setValueAtTime(0.032, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.038);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 0.042);
  }

  function attachScope(canvas) {
    if (!canvas) return;
    scopeCanvas = canvas;
    scopeCtx = canvas.getContext("2d");
    resizeScope();
    drawIdleWave();
  }

  function resizeScope() {
    if (!scopeCanvas || !scopeCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = scopeCanvas.clientWidth || 300;
    const h = scopeCanvas.clientHeight || 58;
    scopeCanvas.width = Math.round(w * dpr);
    scopeCanvas.height = Math.round(h * dpr);
    scopeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!rafId) drawIdleWave();
  }

  function getScopeColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      line: styles.getPropertyValue("--term-prompt").trim() || "#ff8c5a",
      accent2: styles.getPropertyValue("--term-warn").trim() || "#ffd166",
      grid: styles.getPropertyValue("--term-grid").trim() || "rgba(243, 237, 228, 0.1)",
      glow: styles.getPropertyValue("--term-glow").trim() || "rgba(255, 140, 90, 0.36)"
    };
  }

  function drawGraticule(w, h, grid) {
    scopeCtx.strokeStyle = grid;
    scopeCtx.lineWidth = 1;

    // Horizontal centerline
    scopeCtx.beginPath();
    scopeCtx.moveTo(0, h / 2);
    scopeCtx.lineTo(w, h / 2);
    scopeCtx.stroke();

    // Subtle vertical division ticks
    const step = w / 8;
    scopeCtx.globalAlpha = 0.6;
    for (let i = 1; i < 8; i++) {
      const x = Math.round(i * step) + 0.5;
      scopeCtx.beginPath();
      scopeCtx.moveTo(x, h / 2 - 5);
      scopeCtx.lineTo(x, h / 2 + 5);
      scopeCtx.stroke();
    }
    scopeCtx.globalAlpha = 1;
  }

  function drawIdleWave() {
    if (!scopeCanvas || !scopeCtx) return;
    const w = scopeCanvas.clientWidth || 300;
    const h = scopeCanvas.clientHeight || 58;
    const { grid, line } = getScopeColors();

    scopeCtx.clearRect(0, 0, w, h);
    drawGraticule(w, h, grid);

    // Gentle flat signal baseline
    scopeCtx.strokeStyle = line;
    scopeCtx.globalAlpha = 0.48;
    scopeCtx.lineWidth = 1.75;
    scopeCtx.beginPath();
    scopeCtx.moveTo(14, h / 2);
    scopeCtx.lineTo(w - 14, h / 2);
    scopeCtx.stroke();

    // Subtle center dot indicator
    scopeCtx.fillStyle = line;
    scopeCtx.globalAlpha = 0.7;
    scopeCtx.beginPath();
    scopeCtx.arc(w / 2, h / 2, 2.2, 0, Math.PI * 2);
    scopeCtx.fill();
    scopeCtx.globalAlpha = 1;
  }

  function startScopeLoop() {
    if (rafId || !scopeCanvas || !analyser) return;
    quietFrames = 0;

    const draw = () => {
      const w = scopeCanvas.clientWidth || 300;
      const h = scopeCanvas.clientHeight || 58;
      const { grid, line, accent2, glow } = getScopeColors();

      analyser.getByteTimeDomainData(dataArray);

      let maxAmp = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const dev = Math.abs(dataArray[i] - 128);
        if (dev > maxAmp) maxAmp = dev;
      }

      scopeCtx.clearRect(0, 0, w, h);
      drawGraticule(w, h, grid);

      const grad = scopeCtx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, line);
      grad.addColorStop(0.5, accent2);
      grad.addColorStop(1, line);

      scopeCtx.save();
      scopeCtx.strokeStyle = grad;
      scopeCtx.lineWidth = 2;
      scopeCtx.lineJoin = "round";
      scopeCtx.lineCap = "round";
      scopeCtx.shadowColor = glow;
      scopeCtx.shadowBlur = 12;
      scopeCtx.beginPath();

      const slice = w / (dataArray.length - 1);
      for (let i = 0; i < dataArray.length; i++) {
        const v = (dataArray[i] - 128) / 128;
        const x = i * slice;
        const y = h / 2 + v * (h * 0.86);
        if (i === 0) scopeCtx.moveTo(x, y);
        else scopeCtx.lineTo(x, y);
      }
      scopeCtx.stroke();
      scopeCtx.restore();

      if (maxAmp < 1.2) {
        quietFrames += 1;
        if (quietFrames > 20) {
          rafId = null;
          drawIdleWave();
          return;
        }
      } else {
        quietFrames = 0;
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
  }

  function setVoice(key) {
    if (VOICES[key]) voiceKey = key;
    return voiceKey;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    return enabled;
  }

  function playMelody(triggerFn, onDone) {
    // Cheerful ascending-descending pentatonic motif across indices 0..5
    const pattern = [
      [0, 0], [2, 160], [3, 320], [5, 490],
      [4, 680], [3, 840], [2, 1000], [0, 1180]
    ];
    const timers = [];
    pattern.forEach(([idx, delay]) => {
      timers.push(setTimeout(() => triggerFn(idx), delay));
    });
    timers.push(setTimeout(() => {
      if (onDone) onDone();
    }, 1480));
    return () => timers.forEach(clearTimeout);
  }

  return {
    NOTES,
    VOICES,
    playNote,
    playTick,
    attachScope,
    resizeScope,
    setVoice,
    getVoice: () => voiceKey,
    setEnabled,
    isEnabled: () => enabled,
    playMelody
  };
})();
