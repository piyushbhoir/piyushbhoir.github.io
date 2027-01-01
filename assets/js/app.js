/* ==========================================================================
   Main Application Logic — Piyush Bhoir Portfolio
   Zero-dependency vanilla JS, safe for both GitHub Pages and local file://.
   ========================================================================== */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // Safe inline SVG helper (static constant path strings only, never user data)
  const SVG_NS = "http://www.w3.org/2000/svg";
  function makeSvg(size, paths, opts = {}) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    if (opts.fill) {
      svg.setAttribute("fill", "currentColor");
    } else {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", String(opts.strokeWidth || 2));
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
    }
    if (opts.className) svg.setAttribute("class", opts.className);
    paths.forEach(spec => {
      const node = document.createElementNS(SVG_NS, spec.tag || "path");
      Object.entries(spec).forEach(([k, v]) => {
        if (k !== "tag") node.setAttribute(k, String(v));
      });
      svg.append(node);
    });
    return svg;
  }

  const ICONS = {
    arrowRight: (s = 14) => makeSvg(s, [{ d: "M5 12h14" }, { d: "m12 5 7 7-7 7" }], { strokeWidth: 2.2, className: "skill-arrow" }),
    arrowExt: (s = 13) => makeSvg(s, [{ d: "M7 17 17 7" }, { d: "M7 7h10v10" }], { strokeWidth: 2.2, className: "ico-ext" }),
    github: (s = 15) => makeSvg(s, [{ d: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" }], { fill: true }),
    copy: (s = 14) => makeSvg(s, [{ tag: "rect", x: 9, y: 9, width: 13, height: 13, rx: 2 }, { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }]),
    mail: (s = 14) => makeSvg(s, [{ tag: "rect", width: 20, height: 16, x: 2, y: 4, rx: 2 }, { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }]),
    cmd: (s = 14) => makeSvg(s, [{ d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" }]),
    nav: (s = 13) => makeSvg(s, [{ d: "M5 12h14" }, { d: "m12 5 7 7-7 7" }]),
    music: (s = 13) => makeSvg(s, [{ d: "M9 18V5l12-2v13" }, { tag: "circle", cx: 6, cy: 18, r: 3 }, { tag: "circle", cx: 18, cy: 16, r: 3 }]),
    volume: (s = 13) => makeSvg(s, [{ tag: "polygon", points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }, { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }]),
    spark: (s = 13) => makeSvg(s, [{ d: "m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" }]),
    moon: (s = 13) => makeSvg(s, [{ d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }]),
    dice: (s = 13) => makeSvg(s, [{ tag: "rect", width: 18, height: 18, x: 3, y: 3, rx: 3 }, { d: "M8 8h.01" }, { d: "M16 8h.01" }, { d: "M12 12h.01" }, { d: "M8 16h.01" }, { d: "M16 16h.01" }]),
    sliders: (s = 13) => makeSvg(s, [{ d: "M4 21v-7" }, { d: "M4 10V3" }, { d: "M12 21v-9" }, { d: "M12 8V3" }, { d: "M20 21v-5" }, { d: "M20 12V3" }, { d: "M2 14h4" }, { d: "M10 8h4" }, { d: "M18 16h4" }]),
    link: (s = 13) => makeSvg(s, [{ d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }, { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }])
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isFinePointer = window.matchMedia("(pointer: fine)");
  const Synth = window.PortfolioSynth;
  const fullName = `${SITE.firstName} ${SITE.lastName}`;
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");

  /* ---------- OS-Aware Shortcut Hints ---------- */
  document.querySelectorAll("[data-kbd-mod]").forEach(node => {
    node.textContent = isMac ? "⌘K" : "Ctrl K";
  });
  document.querySelectorAll("[data-kbd-combo]").forEach(node => {
    node.textContent = isMac ? "⌘ + K" : "Ctrl + K";
  });

  /* ---------- Toast Notifications ---------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  /* ---------- Clipboard Helper ---------- */
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return true;
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = text;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.append(tmp);
      tmp.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
        showToast(ok ? successMsg : "Could not copy automatically");
      } catch {
        showToast("Could not copy automatically");
      }
      tmp.remove();
      return ok;
    }
  }

  /* ---------- Theme Management (Light / Dark) ---------- */
  const THEME_KEY = "piyush-portfolio-theme";
  const root = document.documentElement;
  const themeColorMeta = $("themeColorMeta");

  function getCurrentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButton() {
    const btn = $("themeToggle");
    const isDark = getCurrentTheme() === "dark";
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isDark ? "#110f0d" : "#faf7f2");
    }
    if (!btn) return;
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("title", isDark ? "Light mode" : "Dark mode");
    btn.setAttribute("aria-pressed", String(isDark));
    const sun = btn.querySelector(".icon-sun");
    const moon = btn.querySelector(".icon-moon");
    if (sun && moon) {
      sun.style.display = isDark ? "block" : "none";
      moon.style.display = isDark ? "none" : "block";
    }
  }

  function setTheme(mode, announce = true) {
    const target = mode === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", target);
    try {
      localStorage.setItem(THEME_KEY, target);
    } catch { /* ignore storage errors */ }
    updateThemeButton();
    Synth.resizeScope();
    if (announce) showToast(`Switched to ${target} theme`);
  }

  function toggleTheme() {
    setTheme(getCurrentTheme() === "dark" ? "light" : "dark");
    Synth.playTick();
  }

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", event => {
    try {
      if (!localStorage.getItem(THEME_KEY)) {
        setTheme(event.matches ? "dark" : "light", false);
      }
    } catch { /* ignore */ }
  });

  $("themeToggle")?.addEventListener("click", toggleTheme);
  updateThemeButton();

  /* ---------- Sticky Header Scrolled State ---------- */
  const siteHeader = $("siteHeader");
  function updateHeaderState() {
    siteHeader?.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ---------- Confetti Burst ---------- */
  function throwConfetti() {
    if (reduceMotion.matches) {
      showToast("Confetti disabled (reduced motion)");
      return;
    }
    const colors = ["#c93f0e", "#f5b82e", "#ff7a45", "#18120e", "#f4eee6", "#1f7a4d"];
    const originX = window.innerWidth * 0.5;
    const originY = window.innerHeight * 0.38;
    const count = 72;

    for (let i = 0; i < count; i++) {
      const piece = el("span", "confetti-piece");
      const size = 6 + Math.random() * 6;
      const angle = Math.random() * Math.PI * 2;
      const velocity = 140 + Math.random() * Math.min(window.innerWidth * 0.45, 420);
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity * 0.65 - 80 + Math.random() * 260;
      const rot = (Math.random() - 0.5) * 900;

      piece.style.width = `${size}px`;
      piece.style.height = `${size * (Math.random() > 0.5 ? 0.6 : 1)}px`;
      piece.style.left = `${originX}px`;
      piece.style.top = `${originY}px`;
      piece.style.background = colors[i % colors.length];
      document.body.append(piece);

      piece.animate(
        [
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
          { transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg)`, opacity: 0 }
        ],
        {
          duration: 1100 + Math.random() * 500,
          easing: "cubic-bezier(0.12, 0.85, 0.25, 1)"
        }
      ).onfinish = () => piece.remove();
    }
    showToast("Celebration launched");
  }

  /* ---------- Populate Core Text & Metadata ---------- */
  document.title = `${fullName} — Computer Engineering Student`;
  document.querySelectorAll("[data-full-name]").forEach(node => {
    node.textContent = fullName;
  });
  $("heroFirst").textContent = SITE.firstName;
  $("heroLast").textContent = SITE.lastName;
  $("heroStatus").textContent = SITE.status;
  $("heroIntro").textContent = SITE.intro;
  $("aboutLead").textContent = SITE.about;
  $("nowTitle").textContent = SITE.nowTitle;
  $("nowText").textContent = SITE.nowText;
  $("year").textContent = String(new Date().getFullYear());

  // Render subtle live local clock (Mumbai, India / IST)
  function updateClock() {
    const node = $("localClock");
    if (!node) return;
    try {
      const timeStr = new Intl.DateTimeFormat("en-IN", {
        timeZone: SITE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      node.textContent = `IST · ${timeStr}`;
    } catch {
      node.textContent = SITE.location;
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Rotating hero subtitle phrases
  const roleNode = $("roleText");
  if (roleNode && SITE.rolePhrases.length) {
    let phraseIdx = 0;
    roleNode.textContent = SITE.rolePhrases[0];
    if (!reduceMotion.matches && SITE.rolePhrases.length > 1) {
      setInterval(() => {
        phraseIdx = (phraseIdx + 1) % SITE.rolePhrases.length;
        roleNode.style.opacity = "0";
        setTimeout(() => {
          roleNode.textContent = SITE.rolePhrases[phraseIdx];
          roleNode.style.opacity = "1";
        }, 200);
      }, 3400);
      roleNode.style.transition = "opacity 200ms ease";
    }
  }

  /* ---------- Render Facts & Now Idea Generator ---------- */
  const factsGrid = $("factsGrid");
  if (factsGrid) {
    SITE.facts.forEach((item, idx) => {
      const card = el("div", "spot-card fact-card");
      const top = el("div", "fact-top");
      top.append(el("span", "fact-label", item.label));
      top.append(el("span", "fact-num", String(idx + 1).padStart(2, "0")));
      card.append(top, el("span", "fact-value", item.value));
      factsGrid.append(card);
    });
  }

  let ideaIdx = -1;
  function showNextIdea(animate = true) {
    const textEl = $("ideaText");
    const tagEl = $("ideaTag");
    if (!textEl || !tagEl || !SITE.ideaPrompts.length) return;
    let next = Math.floor(Math.random() * SITE.ideaPrompts.length);
    if (SITE.ideaPrompts.length > 1 && next === ideaIdx) {
      next = (next + 1) % SITE.ideaPrompts.length;
    }
    ideaIdx = next;
    const picked = SITE.ideaPrompts[ideaIdx];

    if (animate && !reduceMotion.matches) {
      textEl.classList.add("swap");
      setTimeout(() => {
        textEl.textContent = picked.idea;
        tagEl.textContent = picked.tag;
        textEl.classList.remove("swap");
      }, 150);
    } else {
      textEl.textContent = picked.idea;
      tagEl.textContent = picked.tag;
    }
  }
  showNextIdea(false);
  $("shuffleIdea")?.addEventListener("click", () => {
    const ico = $("shuffleIcon");
    if (ico && !reduceMotion.matches) {
      ico.classList.remove("spin-once");
      void ico.offsetWidth;
      ico.classList.add("spin-once");
    }
    showNextIdea(true);
    Synth.playTick();
  });

  /* ---------- Seamless Marquee Band ---------- */
  let lastMarqueeWidth = 0;
  function buildMarquee() {
    const track = $("marqueeTrack");
    if (!track) return;
    lastMarqueeWidth = window.innerWidth;
    track.replaceChildren();

    const words = [
      ...SITE.skills.map(s => s.name),
      "Software",
      "Automation",
      "Artificial intelligence",
      "Web development",
      "FinTech",
      "Automation",
      "Learn by building"
    ];

    const makeGroup = () => {
      const group = el("div", "marquee-group");
      words.forEach(word => {
        const item = el("span", "marquee-item", word);
        item.append(el("span", "marquee-dot"));
        group.append(item);
      });
      return group;
    };

    const first = makeGroup();
    track.append(first);
    const minWidth = Math.max(window.innerWidth * 1.4, 1400);
    const groupWidth = first.getBoundingClientRect().width || 600;
    const copies = Math.max(2, Math.ceil(minWidth / groupWidth));
    for (let i = 1; i < copies; i++) track.append(makeGroup());
    const snapshot = [...track.children].map(c => c.cloneNode(true));
    snapshot.forEach(c => track.append(c));
  }
  buildMarquee();

  /* ---------- Interactive Mechanical Keycap Synth ---------- */
  const synthDeck = $("synthDeck");
  const keysGrid = $("keysGrid");
  const noteReadout = $("noteReadout");
  const keyButtons = [];
  const keyStyles = ["", "key-alt", "", "key-dark", "key-accent", "key-alt"];
  let melodyCancel = null;
  let ledTimer = null;

  function spawnNotePop(button, label) {
    if (reduceMotion.matches) return;
    const rect = button.getBoundingClientRect();
    const pop = el("span", "note-pop", `♪ ${label}`);
    pop.style.left = `${rect.left + rect.width / 2 - 14}px`;
    pop.style.top = `${rect.top + 4}px`;
    document.body.append(pop);
    pop.animate(
      [
        { transform: "translateY(0) scale(0.9)", opacity: 0.95 },
        { transform: "translateY(-44px) scale(1.12)", opacity: 0 }
      ],
      { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ).onfinish = () => pop.remove();
  }

  function triggerKey(index) {
    const btn = keyButtons[index];
    if (!btn) return;
    btn.classList.add("is-down");
    setTimeout(() => btn.classList.remove("is-down"), 140);

    if (synthDeck) {
      synthDeck.classList.add("is-playing");
      clearTimeout(ledTimer);
      ledTimer = setTimeout(() => synthDeck.classList.remove("is-playing"), 260);
    }

    const note = Synth.playNote(index);
    if (noteReadout && note) {
      noteReadout.textContent = `${note.label} · ${Math.round(note.freq)} Hz`;
    }
    spawnNotePop(btn, note ? note.label : "");
  }

  const letters = [...SITE.firstName.toUpperCase().slice(0, 6)];
  letters.forEach((letter, idx) => {
    const note = Synth.NOTES[idx];
    const btn = el("button", `keycap ${keyStyles[idx] || ""}`.trim(), letter);
    btn.type = "button";
    btn.dataset.note = note.label;
    btn.dataset.index = String(idx + 1);
    btn.setAttribute("aria-label", `Key ${letter}, plays note ${note.label}`);
    btn.addEventListener("pointerdown", event => {
      event.preventDefault();
      triggerKey(idx);
    });
    btn.addEventListener("click", event => {
      if (event.detail === 0) triggerKey(idx);
    });
    keyButtons.push(btn);
    keysGrid.append(btn);
  });

  window.addEventListener("keydown", event => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.target.isContentEditable) return;
    if ($("commandPalette")?.open) return;

    const upper = event.key.toUpperCase();
    const letterIndex = letters.indexOf(upper);
    if (letterIndex >= 0) {
      triggerKey(letterIndex);
      return;
    }
    const num = Number(event.key);
    if (num >= 1 && num <= letters.length) {
      triggerKey(num - 1);
    }
  });

  Synth.attachScope($("synthScope"));

  const voiceSwitch = $("voiceSwitch");
  if (voiceSwitch) {
    Object.entries(Synth.VOICES).forEach(([key, config]) => {
      const btn = el("button", `voice-btn${key === Synth.getVoice() ? " active" : ""}`, config.label);
      btn.type = "button";
      btn.dataset.voice = key;
      btn.setAttribute("aria-pressed", String(key === Synth.getVoice()));
      btn.addEventListener("click", () => {
        setSynthVoice(key);
        triggerKey(0);
      });
      voiceSwitch.append(btn);
    });
  }

  function setSynthVoice(key) {
    Synth.setVoice(key);
    document.querySelectorAll(".voice-btn").forEach(btn => {
      const active = btn.dataset.voice === key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const label = Synth.VOICES[key]?.label || key;
    showToast(`Synth voice: ${label}`);
  }

  function toggleSound() {
    const next = Synth.setEnabled(!Synth.isEnabled());
    const btn = $("soundToggle");
    const label = $("soundLabel");
    if (label) label.textContent = next ? "On" : "Off";
    if (btn) {
      btn.classList.toggle("is-active", !next);
      btn.setAttribute("aria-pressed", String(next));
      btn.setAttribute("aria-label", next ? "Mute synthesizer sound" : "Enable synthesizer sound");
      const onIco = btn.querySelector(".ico-sound-on");
      const offIco = btn.querySelector(".ico-sound-off");
      if (onIco && offIco) {
        onIco.style.display = next ? "block" : "none";
        offIco.style.display = next ? "none" : "block";
      }
    }
    showToast(next ? "Audio enabled" : "Audio muted");
  }

  function playDemoMelody() {
    if (melodyCancel) {
      melodyCancel();
      melodyCancel = null;
    }
    const btn = $("melodyBtn");
    const label = $("melodyLabel");
    if (label) label.textContent = "Playing…";
    btn?.classList.add("is-active");
    melodyCancel = Synth.playMelody(triggerKey, () => {
      melodyCancel = null;
      if (label) label.textContent = "Play";
      btn?.classList.remove("is-active");
    });
  }

  $("soundToggle")?.addEventListener("click", toggleSound);
  $("melodyBtn")?.addEventListener("click", playDemoMelody);

  /* ---------- Safe DOM-Based Syntax Highlighter ---------- */
  function detectLang(filename = "") {
    const ext = filename.split(".").pop().toLowerCase();
    if (ext === "py") return "py";
    if (ext === "c" || ext === "h" || ext === "cpp" || ext === "hpp" || ext === "cxx") return "c";
    if (ext === "js" || ext === "ts") return "js";
    if (ext === "html" || ext === "htm") return "html";
    if (ext === "css") return "css";
    if (ext === "sh" || ext === "bash") return "sh";
    return "plain";
  }

  const LANG_REGEX = {
    py: /(#.*$)|(f?"[^"]*"|f?'[^']*')|\b(def|return|import|from|for|in|if|else|elif|class|True|False|None|and|or|not)\b|\b([a-zA-Z_]\w*)(?=\s*\()|\b(\d+(?:\.\d+)?)\b/gm,
    c: /(\/\/.*$)|(#[a-z]+)|(<[^>]+>)|("[^"]*")|\b(int|void|char|float|double|return|if|else|for|while|struct|const)\b|\b([a-zA-Z_]\w*)(?=\s*\()|\b(\d+)\b/gm,
    js: /(\/\/.*$)|("[^"]*"|'[^']*'|`[^`]*`)|\b(const|let|var|return|function|if|else|for|of|new|true|false|null|undefined|async|await)\b|\b([a-zA-Z_$]\w*)(?=\s*\()|\b(\d+(?:\.\d+)?)\b/gm,
    html: /(<\/?[a-zA-Z0-9-]+)|(\/?>)|("[^"]*")|([a-zA-Z-]+)(?==)/gm,
    css: /(\/\*.*?\*\/)|(:root|--[a-z-]+)|([a-z-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8})|\b([a-z-]+)(?=\s*\()|((?:\b\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|%|ms|s)?)/gm,
    sh: /(#.*$)|("[^"]*"|'[^']*')|\b(git|status|add|commit|push|pull|origin|main)\b|(-[a-zA-Z]+)/gm
  };

  function appendHighlightedLine(target, line, lang) {
    const regex = LANG_REGEX[lang];
    if (!regex) {
      target.append(document.createTextNode(line));
      return;
    }
    regex.lastIndex = 0;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        target.append(document.createTextNode(line.slice(lastIndex, match.index)));
      }
      const token = match[0];
      let cls = "";
      if (lang === "py") {
        if (match[1]) cls = "tok-cmt";
        else if (match[2]) cls = "tok-str";
        else if (match[3]) cls = "tok-kw";
        else if (match[4]) cls = "tok-fn";
        else if (match[5]) cls = "tok-num";
      } else if (lang === "c") {
        if (match[1]) cls = "tok-cmt";
        else if (match[2]) cls = "tok-kw";
        else if (match[3] || match[4]) cls = "tok-str";
        else if (match[5]) cls = "tok-kw";
        else if (match[6]) cls = "tok-fn";
        else if (match[7]) cls = "tok-num";
      } else if (lang === "js") {
        if (match[1]) cls = "tok-cmt";
        else if (match[2]) cls = "tok-str";
        else if (match[3]) cls = "tok-kw";
        else if (match[4]) cls = "tok-fn";
        else if (match[5]) cls = "tok-num";
      } else if (lang === "html") {
        if (match[1] || match[2]) cls = "tok-tag";
        else if (match[3]) cls = "tok-str";
        else if (match[4]) cls = "tok-prop";
      } else if (lang === "css") {
        if (match[1]) cls = "tok-cmt";
        else if (match[2]) cls = "tok-kw";
        else if (match[3]) cls = "tok-prop";
        else if (match[4] || match[6]) cls = "tok-num";
        else if (match[5]) cls = "tok-fn";
      } else if (lang === "sh") {
        if (match[1]) cls = "tok-cmt";
        else if (match[2]) cls = "tok-str";
        else if (match[3]) cls = "tok-kw";
        else if (match[4]) cls = "tok-prop";
      }
      target.append(cls ? el("span", cls, token) : document.createTextNode(token));
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < line.length) {
      target.append(document.createTextNode(line.slice(lastIndex)));
    }
  }

  function renderCodeSnippet(code, filename) {
    const codeEl = $("snippetCode");
    if (!codeEl) return;
    codeEl.replaceChildren();
    const lang = detectLang(filename);
    const lines = code.split("\n");
    lines.forEach((line, idx) => {
      const row = el("span", "code-line");
      row.append(el("span", "code-ln", String(idx + 1)));
      const content = el("span", "code-txt");
      appendHighlightedLine(content, line || " ", lang);
      row.append(content);
      codeEl.append(row);
    });
  }

  /* ---------- Interactive Skills Explorer ---------- */
  const categories = ["All", "Languages", "Web", "Tools", "AI & Emerging"];
  let activeCategory = "All";
  let activeSkillName = SITE.skills[0]?.name || "";
  let activeRawCode = SITE.skills[0]?.code || "";

  const filterTabsWrap = $("filterTabs");
  const filterPill = $("filterPill");
  const skillsGrid = $("skillsGrid");

  function movePill(container, pill, target) {
    if (!container || !pill || !target) return;
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    pill.style.width = `${tRect.width}px`;
    pill.style.height = `${tRect.height}px`;
    pill.style.top = `${tRect.top - cRect.top}px`;
    pill.style.transform = `translateX(${tRect.left - cRect.left + container.scrollLeft}px)`;
    pill.style.opacity = "1";
  }

  function renderSkillInspector(skill) {
    if (!skill) return;
    activeSkillName = skill.name;
    activeRawCode = skill.code;
    $("inspectorTitle").textContent = skill.name;
    $("inspectorBadge").textContent = skill.focus;
    $("inspectorDesc").textContent = skill.description;
    $("snippetFile").textContent = skill.file;
    renderCodeSnippet(skill.code, skill.file);

    document.querySelectorAll(".skill-tile").forEach(tile => {
      const selected = tile.dataset.skill === skill.name;
      tile.classList.toggle("active", selected);
      tile.setAttribute("aria-pressed", String(selected));
    });
  }

  function renderSkills() {
    if (!skillsGrid) return;
    skillsGrid.replaceChildren();
    const filtered = activeCategory === "All"
      ? SITE.skills
      : SITE.skills.filter(s => s.category === activeCategory);

    if (!filtered.some(s => s.name === activeSkillName) && filtered[0]) {
      activeSkillName = filtered[0].name;
    }

    filtered.forEach(skill => {
      const tile = el("button", `skill-tile${skill.name === activeSkillName ? " active" : ""}`);
      tile.type = "button";
      tile.dataset.skill = skill.name;
      tile.setAttribute("aria-pressed", String(skill.name === activeSkillName));

      const top = el("div", "skill-tile-top");
      top.append(el("span", "skill-abbr", skill.abbr));
      top.append(el("span", "skill-cat", skill.category));

      const nameRow = el("div", "skill-name-row");
      nameRow.append(el("span", "skill-name", skill.name));
      nameRow.append(ICONS.arrowRight(14));

      tile.append(top, nameRow);
      tile.addEventListener("click", () => {
        renderSkillInspector(skill);
        Synth.playTick();
      });
      skillsGrid.append(tile);
    });

    const current = SITE.skills.find(s => s.name === activeSkillName) || filtered[0];
    if (current) renderSkillInspector(current);
  }

  if (filterTabsWrap) {
    categories.forEach(cat => {
      const tab = el("button", `filter-tab${cat === activeCategory ? " active" : ""}`, cat);
      tab.type = "button";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(cat === activeCategory));
      tab.setAttribute("aria-controls", "skillsGrid");
      tab.addEventListener("click", () => {
        activeCategory = cat;
        filterTabsWrap.querySelectorAll(".filter-tab").forEach(t => {
          const isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });
        movePill(filterTabsWrap, filterPill, tab);
        renderSkills();
        Synth.playTick();
      });
      filterTabsWrap.append(tab);
    });
    renderSkills();
    requestAnimationFrame(() => {
      movePill(filterTabsWrap, filterPill, filterTabsWrap.querySelector(".filter-tab.active"));
    });
  }

  let copyResetTimer = null;
  $("snippetCopy")?.addEventListener("click", async () => {
    const file = $("snippetFile")?.textContent || "snippet";
    const ok = await copyText(activeRawCode, `Copied ${file}`);
    Synth.playTick();
    if (!ok) return;
    const btn = $("snippetCopy");
    const label = $("snippetCopyLabel");
    const copyIco = btn?.querySelector(".ico-copy");
    const checkIco = btn?.querySelector(".ico-check");
    if (btn) btn.classList.add("copied");
    if (label) label.textContent = "Copied";
    if (copyIco && checkIco) {
      copyIco.style.display = "none";
      checkIco.style.display = "block";
    }
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      btn?.classList.remove("copied");
      if (label) label.textContent = "Copy";
      if (copyIco && checkIco) {
        copyIco.style.display = "block";
        checkIco.style.display = "none";
      }
    }, 1600);
  });

  /* ---------- Interactive Terminal ---------- */
  const termBody = $("termBody");
  const termInput = $("termInput");
  const termQuick = $("termQuick");
  const history = [];
  let historyIdx = 0;

  const FILES = {
    "profile.md": () => [
      { cls: "ok", text: `# Hi, I'm ${SITE.firstName}` },
      { cls: "", text: `${SITE.role} in ${SITE.location}. I learn by building.` },
      { cls: "muted", text: "- Working on: my portfolio" },
      { cls: "muted", text: "- Education: B.Tech Computer Engineering at DBIT" },
      { cls: "muted", text: "- Learning: C++, Python, JavaScript" },
      { cls: "muted", text: "- Exploring: AI, web development, automation" }
    ],
    "readme.md": () => [
      { cls: "ok", text: `${fullName} — personal portfolio` },
      { cls: "", text: "A first-year B.Tech Computer Engineering student at DBIT, Mumbai." },
      { cls: "muted", text: "Static site with an interactive skills explorer, terminal, theme switcher, and synthesizer." }
    ],
    "skills.json": () => [
      { cls: "", text: JSON.stringify(SITE.skills.map(s => s.name), null, 2) }
    ]
  };

  const COMMANDS = {
    help: {
      run: () => [
        { cls: "ok", text: "Available commands:" },
        { cls: "muted", text: "  whoami         — short introduction" },
        { cls: "muted", text: "  skills         — core technologies I'm learning" },
        { cls: "muted", text: "  learning       — current stage & focus" },
        { cls: "muted", text: "  ls             — list readable files" },
        { cls: "muted", text: "  cat <file>     — read profile.md, readme.md, skills.json" },
        { cls: "muted", text: "  journal        — latest progress note" },
        { cls: "muted", text: "  idea           — roll a random starter idea" },
        { cls: "muted", text: "  contact        — GitHub & links" },
        { cls: "muted", text: "  date           — current local time (IST)" },
        { cls: "muted", text: "  play           — trigger the keycap melody" },
        { cls: "muted", text: "  theme dark|light — switch colour mode" },
        { cls: "muted", text: "  confetti       — launch a celebration" },
        { cls: "muted", text: "  palette        — open quick command menu" },
        { cls: "muted", text: "  clear          — clear terminal output" }
      ]
    },
    whoami: {
      run: () => [
        { cls: "ok", text: `${fullName} — ${SITE.role}` },
        { cls: "", text: SITE.about }
      ]
    },
    about: { run: () => COMMANDS.whoami.run() },
    skills: {
      run: () => [
        { cls: "ok", text: "Core stack (learning & practicing):" },
        { cls: "", text: "  " + SITE.skills.map(s => s.name).join("  ·  ") }
      ]
    },
    learning: {
      run: () => [
        { cls: "warn", text: SITE.nowTitle },
        { cls: "", text: SITE.nowText }
      ]
    },
    interests: {
      run: () => [{ cls: "", text: "Software engineering · Artificial intelligence · Web development · Data science · FinTech · Automation · Emerging technologies" }]
    },
    ls: {
      run: () => [{ cls: "ok", text: Object.keys(FILES).join("   ") }]
    },
    cat: {
      run: args => {
        const file = (args[0] || "").toLowerCase();
        if (!file) {
          return [{ cls: "warn", text: `Usage: cat <file>  (try: ${Object.keys(FILES).join(", ")})` }];
        }
        const reader = FILES[file];
        if (!reader) {
          return [{ cls: "warn", text: `cat: ${args[0]}: No such file` }];
        }
        return reader();
      }
    },
    date: {
      run: () => {
        try {
          const str = new Intl.DateTimeFormat("en-IN", {
            timeZone: SITE.timezone,
            dateStyle: "full",
            timeStyle: "short"
          }).format(new Date());
          return [{ cls: "ok", text: `${str} (IST)` }];
        } catch {
          return [{ cls: "ok", text: new Date().toLocaleString() }];
        }
      }
    },
    echo: {
      run: (_args, rawArgs) => [{ cls: "", text: rawArgs || "" }]
    },
    journal: {
      run: () =>
        SITE.journal.map(entry => ({
          cls: "",
          text: `[${entry.date}] ${entry.title} — ${entry.text}`
        }))
    },
    idea: {
      run: () => {
        const pick = SITE.ideaPrompts[Math.floor(Math.random() * SITE.ideaPrompts.length)];
        return [
          { cls: "warn", text: `Starter idea (not built yet): ${pick.idea}` },
          { cls: "muted", text: `Suggested focus: ${pick.tag}` }
        ];
      }
    },
    contact: {
      run: () => {
        const lines = [{ cls: "ok", text: `GitHub: ${SITE.github}` }];
        if (SITE.email) lines.push({ cls: "", text: `Email:  ${SITE.email}` });
        if (SITE.linkedin) lines.push({ cls: "", text: `LinkedIn: ${SITE.linkedin}` });
        if (!SITE.email && !SITE.linkedin) {
          lines.push({ cls: "muted", text: "More links coming soon." });
        }
        return lines;
      }
    },
    play: {
      run: () => {
        playDemoMelody();
        return [{ cls: "ok", text: "♪ Playing pentatonic keycap melody..." }];
      }
    },
    synth: { run: () => COMMANDS.play.run() },
    theme: {
      run: args => {
        const target = args[0];
        if (target === "dark" || target === "light") {
          setTheme(target, false);
          return [{ cls: "ok", text: `Theme set to ${target}.` }];
        }
        const next = getCurrentTheme() === "dark" ? "light" : "dark";
        setTheme(next, false);
        return [{ cls: "ok", text: `Toggled theme to ${next}.` }];
      }
    },
    confetti: {
      run: () => {
        throwConfetti();
        return [{ cls: "ok", text: "Boom! Confetti launched." }];
      }
    },
    palette: {
      run: () => {
        openPalette();
        return [{ cls: "muted", text: "Opened command palette." }];
      }
    },
    clear: {
      run: () => {
        termBody.replaceChildren();
        return null;
      }
    }
  };

  function appendTermLine(text, className = "term-out") {
    termBody.append(el("div", `term-line ${className}`, text));
  }

  function runCommand(raw) {
    const input = raw.trim();
    if (!input) return;

    history.push(input);
    historyIdx = history.length;

    const promptRow = el("div", "term-line");
    promptRow.append(el("span", "term-prompt", "piyush@portfolio:~$ "));
    promptRow.append(document.createTextNode(input));
    termBody.append(promptRow);

    const parts = input.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).map(s => s.toLowerCase());
    const rawArgs = input.slice(parts[0].length).trim();
    const entry = COMMANDS[cmd];

    if (entry) {
      const output = entry.run(args, rawArgs);
      if (Array.isArray(output)) {
        output.forEach(item => appendTermLine(item.text, `term-out ${item.cls || ""}`.trim()));
      }
      Synth.playTick();
    } else {
      appendTermLine(`command not found: ${cmd}. Try "help" or "ls".`, "term-out warn");
    }

    termBody.scrollTop = termBody.scrollHeight;
  }

  if (termBody) {
    const banner = el("div", "term-banner");
    banner.append(el("strong", "", `${fullName} · Interactive Shell`));
    banner.append(document.createTextNode(' — type "help" to explore, "ls" to view files, or click a chip below.'));
    termBody.append(banner);

    // Pro UX: clicking empty terminal output focuses input (without breaking text selection)
    termBody.addEventListener("click", () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) termInput?.focus();
    });
  }

  const quickList = ["whoami", "skills", "ls", "cat profile.md", "idea", "play", "theme", "help"];
  if (termQuick) {
    quickList.forEach(cmd => {
      const chip = el("button", "quick-cmd", cmd);
      chip.type = "button";
      chip.addEventListener("click", () => runCommand(cmd));
      termQuick.append(chip);
    });
  }

  $("termClear")?.addEventListener("click", () => runCommand("clear"));

  termInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      runCommand(termInput.value);
      termInput.value = "";
    } else if (event.key === "ArrowUp") {
      if (!history.length) return;
      event.preventDefault();
      historyIdx = Math.max(0, historyIdx - 1);
      termInput.value = history[historyIdx] || "";
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      historyIdx = Math.min(history.length, historyIdx + 1);
      termInput.value = history[historyIdx] || "";
    } else if (event.key === "Tab") {
      event.preventDefault();
      const raw = termInput.value.trimStart();
      if (!raw) return;
      const lower = raw.toLowerCase();
      if (lower.startsWith("cat ")) {
        const partial = lower.slice(4);
        const match = Object.keys(FILES).find(name => name.startsWith(partial));
        if (match) termInput.value = `cat ${match}`;
      } else {
        const match = Object.keys(COMMANDS).find(name => name.startsWith(lower));
        if (match) termInput.value = match;
      }
    }
  });

  /* ---------- Journal / Learning Log ---------- */
  const journalList = $("journalList");
  if (journalList) {
    SITE.journal.forEach(entry => {
      const row = el("article", "journal-row reveal");
      const dateWrap = el("div", "journal-date-wrap");
      dateWrap.append(el("span", "journal-node"));
      dateWrap.append(el("time", "journal-date", entry.date));

      const body = el("div", "journal-content");
      body.append(el("h3", "", entry.title));
      body.append(el("p", "", entry.text));

      const badge = el("span", "journal-badge", entry.tag || "Note");
      row.append(dateWrap, body, badge);
      journalList.append(row);
    });

    // Honest upcoming slot so the timeline feels intentional while starting fresh
    if (SITE.projects.length === 0) {
      const next = el("div", "journal-row is-upcoming reveal");
      const dateWrap = el("div", "journal-date-wrap");
      dateWrap.append(el("span", "journal-node"));
      dateWrap.append(el("span", "journal-date", "Up next"));

      const body = el("div", "journal-content");
      body.append(el("h3", "", "First project log"));
      body.append(el("p", "", "This timeline will grow as I ship real experiments in C++, Python, and JavaScript."));

      next.append(dateWrap, body, el("span", "journal-badge", "Upcoming"));
      journalList.append(next);
    }
  }

  /* ---------- Optional Future Projects (Hidden When Empty) ---------- */
  if (SITE.projects && SITE.projects.length > 0) {
    const section = $("projectsSection");
    const grid = $("projectsGrid");
    if (section && grid) {
      section.hidden = false;
      SITE.projects.forEach(proj => {
        const card = el("article", "spot-card project-card");
        card.append(el("span", "fact-label", proj.status || "Project"));
        card.append(el("h3", "", proj.name));
        card.append(el("p", "", proj.description));
        const tags = el("div", "project-tags");
        (proj.tags || []).forEach(t => tags.append(el("span", "project-tag", t)));
        card.append(tags);
        if (proj.url) {
          const link = el("a", "btn btn-secondary");
          link.href = proj.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.append(el("span", "", "View project"), ICONS.arrowExt(13));
          card.append(link);
        }
        grid.append(card);
      });
    }
  }

  /* ---------- Contact & Footer Actions ---------- */
  const footerActions = $("footerActions");
  if (footerActions) {
    if (SITE.email) {
      const mailBtn = el("a", "btn btn-primary");
      mailBtn.href = `mailto:${SITE.email}`;
      mailBtn.append(ICONS.mail(15), el("span", "", "Email me"));
      footerActions.append(mailBtn);

      const copyEmail = el("button", "btn btn-secondary");
      copyEmail.type = "button";
      copyEmail.append(ICONS.copy(14), el("span", "", "Copy email"));
      copyEmail.addEventListener("click", () => copyText(SITE.email, "Email copied"));
      footerActions.append(copyEmail);
    }

    if (SITE.github) {
      const gh = el("a", "btn btn-primary");
      gh.href = SITE.github;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.append(ICONS.github(15), el("span", "", "GitHub"), ICONS.arrowExt(13));
      footerActions.append(gh);

      const copyGh = el("button", "btn btn-secondary");
      copyGh.type = "button";
      copyGh.append(ICONS.copy(14), el("span", "", "Copy GitHub URL"));
      copyGh.addEventListener("click", () => copyText(SITE.github, "GitHub URL copied"));
      footerActions.append(copyGh);
    }

    if (SITE.linkedin) {
      const li = el("a", "btn btn-secondary");
      li.href = SITE.linkedin;
      li.target = "_blank";
      li.rel = "noopener noreferrer";
      li.append(el("span", "", "LinkedIn"), ICONS.arrowExt(13));
      footerActions.append(li);
    }

    const paletteBtn = el("button", "btn btn-secondary");
    paletteBtn.type = "button";
    paletteBtn.append(ICONS.cmd(14), el("span", "", "Command Palette"));
    paletteBtn.addEventListener("click", openPalette);
    footerActions.append(paletteBtn);
  }

  $("backToTop")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
  });

  /* ---------- Searchable Command Palette (Ctrl/Cmd + K) ---------- */
  const palette = $("commandPalette");
  const paletteInput = $("paletteInput");
  const paletteList = $("paletteList");
  let selectedIdx = 0;
  let visibleActions = [];

  const scrollToSection = id => () => {
    const target = $(id);
    if (target) target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
  };

  function getPaletteActions() {
    const actions = [
      { group: "Navigate", icon: "nav", label: "Jump to About", hint: "01", run: scrollToSection("about") },
      { group: "Navigate", icon: "nav", label: "Jump to Skills", hint: "02", run: scrollToSection("skills") },
      { group: "Navigate", icon: "nav", label: "Jump to Terminal", hint: "03", run: scrollToSection("terminal") },
      { group: "Navigate", icon: "nav", label: "Jump to Journal", hint: "04", run: scrollToSection("journal") },
      { group: "Navigate", icon: "nav", label: "Jump to Contact", hint: "05", run: scrollToSection("contact") },
      { group: "Interact", icon: "music", label: "Play keycap melody", hint: "♪", run: () => { window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" }); playDemoMelody(); } },
      { group: "Interact", icon: "volume", label: Synth.isEnabled() ? "Mute synth audio" : "Enable synth audio", hint: "Audio", run: toggleSound },
      { group: "Interact", icon: "sliders", label: "Switch synth voice: Warm", hint: "Voice", run: () => setSynthVoice("warm") },
      { group: "Interact", icon: "sliders", label: "Switch synth voice: Chiptune", hint: "Voice", run: () => setSynthVoice("chiptune") },
      { group: "Interact", icon: "sliders", label: "Switch synth voice: Rhodes", hint: "Voice", run: () => setSynthVoice("rhodes") },
      { group: "Interact", icon: "sliders", label: "Switch synth voice: Lo-Fi", hint: "Voice", run: () => setSynthVoice("lofi") },
      { group: "Interact", icon: "dice", label: "Roll random starter idea", hint: "Dice", run: () => { scrollToSection("about")(); showNextIdea(true); } },
      { group: "Interact", icon: "spark", label: "Throw confetti", hint: "Fun", run: throwConfetti },
      { group: "Appearance", icon: "moon", label: getCurrentTheme() === "dark" ? "Switch to Light mode" : "Switch to Dark mode", hint: "Theme", run: toggleTheme },
      { group: "Links", icon: "github", label: "Open GitHub profile", hint: "External", run: () => window.open(SITE.github, "_blank", "noopener,noreferrer") },
      { group: "Links", icon: "link", label: "Copy GitHub URL", hint: "Copy", run: () => copyText(SITE.github, "GitHub URL copied") }
    ];
    if (SITE.email) {
      actions.push({ group: "Links", icon: "copy", label: "Copy email address", hint: "Copy", run: () => copyText(SITE.email, "Email copied") });
    }
    if (SITE.linkedin) {
      actions.push({ group: "Links", icon: "link", label: "Open LinkedIn profile", hint: "External", run: () => window.open(SITE.linkedin, "_blank", "noopener,noreferrer") });
    }
    return actions;
  }

  function renderPalette(query = "") {
    if (!paletteList) return;
    paletteList.replaceChildren();
    const q = query.trim().toLowerCase();
    const all = getPaletteActions();
    visibleActions = q
      ? all.filter(a => `${a.group} ${a.label} ${a.hint}`.toLowerCase().includes(q))
      : all;

    if (!visibleActions.length) {
      paletteList.append(el("div", "palette-empty", `No matching commands for "${query}"`));
      selectedIdx = 0;
      paletteInput?.removeAttribute("aria-activedescendant");
      return;
    }

    selectedIdx = Math.min(selectedIdx, visibleActions.length - 1);
    let lastGroup = "";

    visibleActions.forEach((action, idx) => {
      if (action.group !== lastGroup) {
        lastGroup = action.group;
        paletteList.append(el("div", "palette-group-label", action.group));
      }
      const btn = el("button", `palette-item${idx === selectedIdx ? " is-selected" : ""}`);
      btn.type = "button";
      btn.id = `palette-opt-${idx}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === selectedIdx));
      btn.dataset.idx = String(idx);

      const left = el("span", "palette-item-left");
      const icoWrap = el("span", "palette-ico");
      const icoFn = ICONS[action.icon] || ICONS.nav;
      icoWrap.append(icoFn(13));
      left.append(icoWrap, el("span", "", action.label));

      btn.append(left, el("span", "palette-item-hint", action.hint));
      btn.addEventListener("pointermove", () => {
        if (selectedIdx === idx) return;
        selectedIdx = idx;
        updatePaletteSelection();
      });
      btn.addEventListener("click", () => executePaletteAction(idx));
      paletteList.append(btn);
    });
    paletteInput?.setAttribute("aria-activedescendant", `palette-opt-${selectedIdx}`);
  }

  function updatePaletteSelection() {
    paletteList.querySelectorAll(".palette-item").forEach(btn => {
      const active = Number(btn.dataset.idx) === selectedIdx;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        btn.scrollIntoView({ block: "nearest" });
        paletteInput?.setAttribute("aria-activedescendant", btn.id);
      }
    });
  }

  function executePaletteAction(idx) {
    const action = visibleActions[idx];
    if (!action) return;
    palette.close();
    action.run();
  }

  function openPalette() {
    if (!palette) return;
    selectedIdx = 0;
    paletteInput.value = "";
    renderPalette("");
    if (!palette.open) palette.showModal();
    requestAnimationFrame(() => paletteInput.focus());
  }

  $("cmdTrigger")?.addEventListener("click", openPalette);
  $("paletteClose")?.addEventListener("click", () => palette?.close());
  palette?.addEventListener("click", event => {
    if (event.target === palette) palette.close();
  });
  paletteInput?.addEventListener("input", () => {
    selectedIdx = 0;
    renderPalette(paletteInput.value);
  });
  paletteInput?.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!visibleActions.length) return;
      selectedIdx = (selectedIdx + 1) % visibleActions.length;
      updatePaletteSelection();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!visibleActions.length) return;
      selectedIdx = (selectedIdx - 1 + visibleActions.length) % visibleActions.length;
      updatePaletteSelection();
    } else if (event.key === "Enter") {
      event.preventDefault();
      executePaletteAction(selectedIdx);
    }
  });

  window.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (palette?.open) palette.close();
      else openPalette();
    }
  });

  /* ---------- Mobile Navigation Drawer ---------- */
  const menuToggle = $("menuToggle");
  const mobileNav = $("mobileNav");

  function closeMobileNav() {
    mobileNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  }

  menuToggle?.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  mobileNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMobileNav));
  window.addEventListener("keydown", event => {
    if (event.key === "Escape" && mobileNav?.classList.contains("open")) closeMobileNav();
  });

  /* ---------- Scroll Progress Bar (Clamped 0..1) ---------- */
  const progressBar = $("scrollProgress");
  function updateProgress() {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* ---------- Scroll Spy & Sliding Nav Indicator ---------- */
  const navWrap = $("desktopNav");
  const navIndicator = $("navIndicator");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const spySections = navLinks
    .map(link => $(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  function setActiveNav(id) {
    let activeLink = null;
    navLinks.forEach(link => {
      const match = Boolean(id) && link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", match);
      if (match) {
        link.setAttribute("aria-current", "location");
        activeLink = link;
      } else {
        link.removeAttribute("aria-current");
      }
    });
    mobileNav?.querySelectorAll("a").forEach(link => {
      const match = Boolean(id) && link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", match);
      if (match) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (activeLink) {
      movePill(navWrap, navIndicator, activeLink);
    } else if (navIndicator) {
      navIndicator.style.opacity = "0";
    }
  }

  const spyObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
  );
  spySections.forEach(sec => spyObserver.observe(sec));

  window.addEventListener("scroll", () => {
    if (window.scrollY < 160) setActiveNav("");
  }, { passive: true });

  // Unified debounced resize handler for scope, sliding pills & marquee
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    Synth.resizeScope();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const activeDesktop = navWrap?.querySelector(".nav-link.active");
      if (activeDesktop) movePill(navWrap, navIndicator, activeDesktop);
      const activeFilter = filterTabsWrap?.querySelector(".filter-tab.active");
      if (activeFilter) movePill(filterTabsWrap, filterPill, activeFilter);
      if (Math.abs(window.innerWidth - lastMarqueeWidth) > 120) buildMarquee();
    }, 120);
  });

  /* ---------- Scroll Reveals ---------- */
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  document.querySelectorAll(".reveal").forEach(node => revealObserver.observe(node));

  /* ---------- Pointer-Reactive Hero Glow, Card Spotlights & Deck Tilt ---------- */
  if (isFinePointer.matches && !reduceMotion.matches) {
    const hero = $("hero");
    const deck = $("synthDeck");
    let pointerRaf = null;
    let lastEvent = null;

    document.addEventListener("pointermove", event => {
      lastEvent = event;
      if (pointerRaf) return;
      pointerRaf = requestAnimationFrame(() => {
        pointerRaf = null;
        const e = lastEvent;
        if (!e) return;

        if (hero) {
          const r = hero.getBoundingClientRect();
          if (r.bottom > 0) {
            hero.style.setProperty("--hx", `${((e.clientX - r.left) / r.width) * 100}%`);
            hero.style.setProperty("--hy", `${((e.clientY - r.top) / r.height) * 100}%`);
          }
        }

        if (deck) {
          const r = deck.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) {
            const nx = (e.clientX / window.innerWidth) - 0.5;
            const ny = (e.clientY / window.innerHeight) - 0.5;
            deck.style.setProperty("--deck-ry", `${(nx * 9).toFixed(2)}deg`);
            deck.style.setProperty("--deck-rx", `${(-ny * 7).toFixed(2)}deg`);
          }
        }

        const card = e.target.closest(".spot-card");
        if (card) {
          const cr = card.getBoundingClientRect();
          card.style.setProperty("--sx", `${e.clientX - cr.left}px`);
          card.style.setProperty("--sy", `${e.clientY - cr.top}px`);
        }
      });
    }, { passive: true });

    document.querySelectorAll(".btn-magnetic").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }
})();
