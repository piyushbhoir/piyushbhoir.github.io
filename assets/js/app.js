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

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isFinePointer = window.matchMedia("(pointer: fine)");
  const Synth = window.PortfolioSynth;
  const fullName = `${SITE.firstName} ${SITE.lastName}`;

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
    } catch {
      // Fallback for restricted contexts (e.g., file://)
      const tmp = document.createElement("textarea");
      tmp.value = text;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.append(tmp);
      tmp.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast("Could not copy automatically");
      }
      tmp.remove();
    }
  }

  /* ---------- Theme Management (Light / Dark) ---------- */
  const THEME_KEY = "piyush-portfolio-theme";
  const root = document.documentElement;

  function getCurrentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButton() {
    const btn = $("themeToggle");
    if (!btn) return;
    const isDark = getCurrentTheme() === "dark";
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

  // Respect system preference changes if user hasn't explicitly chosen a theme
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", event => {
    try {
      if (!localStorage.getItem(THEME_KEY)) {
        setTheme(event.matches ? "dark" : "light", false);
      }
    } catch { /* ignore */ }
  });

  $("themeToggle")?.addEventListener("click", toggleTheme);
  updateThemeButton();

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

  // Render subtle live local clock (Maharashtra, India / IST)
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
    SITE.facts.forEach(item => {
      const card = el("div", "spot-card fact-card");
      card.append(el("span", "fact-label", item.label));
      card.append(el("span", "fact-value", item.value));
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
    showNextIdea(true);
    Synth.playTick();
  });

  /* ---------- Seamless Marquee Band ---------- */
  function buildMarquee() {
    const track = $("marqueeTrack");
    if (!track) return;
    track.replaceChildren();

    const words = [
      ...SITE.skills.map(s => s.name),
      "Software",
      "Automation",
      "Music",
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

    // Always fill at least 2x viewport width for a gap-free loop
    const first = makeGroup();
    track.append(first);
    const minWidth = Math.max(window.innerWidth * 1.4, 1400);
    const groupWidth = first.getBoundingClientRect().width || 600;
    const copies = Math.max(2, Math.ceil(minWidth / groupWidth));
    for (let i = 1; i < copies; i++) track.append(makeGroup());
    // Double the set so translating -50% loops cleanly
    const snapshot = [...track.children].map(c => c.cloneNode(true));
    snapshot.forEach(c => track.append(c));
  }
  buildMarquee();

  /* ---------- Interactive Mechanical Keycap Synth ---------- */
  const keysGrid = $("keysGrid");
  const noteReadout = $("noteReadout");
  const keyButtons = [];
  const keyStyles = ["", "key-alt", "", "key-dark", "key-accent", "key-alt"];
  let melodyCancel = null;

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
      // Allow Enter/Space activation via keyboard focus without double firing pointer
      if (event.detail === 0) triggerKey(idx);
    });
    keyButtons.push(btn);
    keysGrid.append(btn);
  });

  // Safe global keyboard handler (ignores modifiers, inputs, dialogs)
  window.addEventListener("keydown", event => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) return;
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

  // Attach HiDPI waveform scope
  Synth.attachScope($("synthScope"));
  window.addEventListener("resize", () => Synth.resizeScope());

  // Voice switcher buttons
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
    if (btn) {
      btn.textContent = next ? "Sound: On" : "Sound: Off";
      btn.classList.toggle("is-active", !next);
    }
    showToast(next ? "Audio enabled" : "Audio muted");
  }

  function playDemoMelody() {
    if (melodyCancel) {
      melodyCancel();
      melodyCancel = null;
    }
    const btn = $("melodyBtn");
    if (btn) {
      btn.textContent = "Playing…";
      btn.classList.add("is-active");
    }
    melodyCancel = Synth.playMelody(triggerKey, () => {
      melodyCancel = null;
      if (btn) {
        btn.textContent = "▶ Play";
        btn.classList.remove("is-active");
      }
    });
  }

  $("soundToggle")?.addEventListener("click", toggleSound);
  $("melodyBtn")?.addEventListener("click", playDemoMelody);

  /* ---------- Interactive Skills Explorer ---------- */
  const categories = ["All", "Languages", "Web", "Tools"];
  let activeCategory = "All";
  let activeSkillName = SITE.skills[0]?.name || "";

  const filterTabsWrap = $("filterTabs");
  const filterPill = $("filterPill");
  const skillsGrid = $("skillsGrid");

  function movePill(container, pill, target) {
    if (!container || !pill || !target) return;
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    pill.style.width = `${tRect.width}px`;
    pill.style.transform = `translateX(${tRect.left - cRect.left}px)`;
    pill.style.opacity = "1";
  }

  function renderSkillInspector(skill) {
    if (!skill) return;
    activeSkillName = skill.name;
    $("inspectorTitle").textContent = skill.name;
    $("inspectorBadge").textContent = skill.focus;
    $("inspectorDesc").textContent = skill.description;
    $("snippetFile").textContent = skill.file;
    $("snippetCode").textContent = skill.code;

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

      tile.append(top, el("span", "skill-name", skill.name));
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
      tab.addEventListener("click", () => {
        activeCategory = cat;
        filterTabsWrap.querySelectorAll(".filter-tab").forEach(t => {
          t.classList.toggle("active", t === tab);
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

  $("snippetCopy")?.addEventListener("click", () => {
    const code = $("snippetCode")?.textContent || "";
    const file = $("snippetFile")?.textContent || "snippet";
    copyText(code, `Copied ${file}`);
    Synth.playTick();
  });

  /* ---------- Interactive Terminal ---------- */
  const termBody = $("termBody");
  const termInput = $("termInput");
  const termQuick = $("termQuick");
  const history = [];
  let historyIdx = 0;

  const COMMANDS = {
    help: {
      desc: "Show available commands",
      run: () => [
        { cls: "ok", text: "Available commands:" },
        { cls: "muted", text: "  whoami      — short introduction" },
        { cls: "muted", text: "  skills      — core technologies I'm learning" },
        { cls: "muted", text: "  learning    — current stage & focus" },
        { cls: "muted", text: "  interests   — things I enjoy exploring" },
        { cls: "muted", text: "  journal     — latest progress note" },
        { cls: "muted", text: "  idea        — roll a random starter idea" },
        { cls: "muted", text: "  contact     — GitHub & links" },
        { cls: "muted", text: "  play        — trigger the keycap melody" },
        { cls: "muted", text: "  theme dark|light — switch colour mode" },
        { cls: "muted", text: "  confetti    — launch a celebration" },
        { cls: "muted", text: "  palette     — open Ctrl/Cmd + K menu" },
        { cls: "muted", text: "  clear       — clear terminal output" }
      ]
    },
    whoami: {
      desc: "Who I am",
      run: () => [
        { cls: "ok", text: `${fullName} — ${SITE.role}` },
        { cls: "", text: SITE.about }
      ]
    },
    about: {
      run: () => COMMANDS.whoami.run()
    },
    skills: {
      desc: "Current stack",
      run: () => [
        { cls: "ok", text: "Core stack (learning & practicing):" },
        { cls: "", text: "  " + SITE.skills.map(s => s.name).join("  ·  ") }
      ]
    },
    learning: {
      desc: "Current focus",
      run: () => [
        { cls: "warn", text: SITE.nowTitle },
        { cls: "", text: SITE.nowText }
      ]
    },
    interests: {
      run: () => [{ cls: "", text: "Software · Automation · Music" }]
    },
    journal: {
      desc: "Latest log",
      run: () =>
        SITE.journal.map(entry => ({
          cls: "",
          text: `[${entry.date}] ${entry.title} — ${entry.text}`
        }))
    },
    idea: {
      desc: "Random idea",
      run: () => {
        const pick = SITE.ideaPrompts[Math.floor(Math.random() * SITE.ideaPrompts.length)];
        return [
          { cls: "warn", text: `Starter idea (not built yet): ${pick.idea}` },
          { cls: "muted", text: `Suggested focus: ${pick.tag}` }
        ];
      }
    },
    contact: {
      desc: "Links",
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
      desc: "Play melody",
      run: () => {
        playDemoMelody();
        return [{ cls: "ok", text: "♪ Playing pentatonic keycap melody..." }];
      }
    },
    theme: {
      desc: "Toggle theme",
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
      desc: "Clear screen",
      run: () => {
        termBody.replaceChildren();
        return null;
      }
    }
  };

  function appendTermLine(text, className = "term-out") {
    const line = el("div", `term-line ${className}`, text);
    termBody.append(line);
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

    const [cmd, ...args] = input.toLowerCase().split(/\s+/);
    const entry = COMMANDS[cmd];

    if (entry) {
      const output = entry.run(args);
      if (Array.isArray(output)) {
        output.forEach(item => appendTermLine(item.text, `term-out ${item.cls || ""}`.trim()));
      }
      Synth.playTick();
    } else {
      appendTermLine(`command not found: ${cmd}. Try "help".`, "term-out warn");
    }

    termBody.scrollTop = termBody.scrollHeight;
  }

  if (termBody) {
    appendTermLine("Welcome to Piyush's interactive terminal. Type \"help\" or click a chip below.", "term-out muted");
  }

  const quickList = ["whoami", "skills", "learning", "idea", "play", "theme", "confetti", "help"];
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
      const val = termInput.value.trim().toLowerCase();
      if (!val) return;
      const match = Object.keys(COMMANDS).find(name => name.startsWith(val));
      if (match) termInput.value = match;
    }
  });

  /* ---------- Journal ---------- */
  const journalList = $("journalList");
  if (journalList) {
    SITE.journal.forEach(entry => {
      const row = el("article", "journal-row reveal");
      const time = el("time", "journal-date", entry.date);
      const body = el("div", "journal-content");
      body.append(el("h3", "", entry.title));
      body.append(el("p", "", entry.text));
      const badge = el("span", "journal-badge", entry.tag || "Note");
      row.append(time, body, badge);
      journalList.append(row);
    });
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
          const link = el("a", "btn btn-secondary", "View project ↗");
          link.href = proj.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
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
      const mailBtn = el("a", "btn btn-primary", "Email me");
      mailBtn.href = `mailto:${SITE.email}`;
      footerActions.append(mailBtn);

      const copyEmail = el("button", "btn btn-secondary", "Copy email");
      copyEmail.type = "button";
      copyEmail.addEventListener("click", () => copyText(SITE.email, "Email copied"));
      footerActions.append(copyEmail);
    }

    if (SITE.github) {
      const gh = el("a", "btn btn-primary", "GitHub ↗");
      gh.href = SITE.github;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      footerActions.append(gh);

      const copyGh = el("button", "btn btn-secondary", "Copy GitHub URL");
      copyGh.type = "button";
      copyGh.addEventListener("click", () => copyText(SITE.github, "GitHub URL copied"));
      footerActions.append(copyGh);
    }

    if (SITE.linkedin) {
      const li = el("a", "btn btn-secondary", "LinkedIn ↗");
      li.href = SITE.linkedin;
      li.target = "_blank";
      li.rel = "noopener noreferrer";
      footerActions.append(li);
    }

    const paletteBtn = el("button", "btn btn-secondary", "Open Command Palette");
    paletteBtn.type = "button";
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
      { group: "Navigate", label: "Jump to About", hint: "01", run: scrollToSection("about") },
      { group: "Navigate", label: "Jump to Skills", hint: "02", run: scrollToSection("skills") },
      { group: "Navigate", label: "Jump to Terminal", hint: "03", run: scrollToSection("terminal") },
      { group: "Navigate", label: "Jump to Journal", hint: "04", run: scrollToSection("journal") },
      { group: "Navigate", label: "Jump to Contact", hint: "05", run: scrollToSection("contact") },
      { group: "Interact", label: "Play keycap melody", hint: "♪", run: () => { window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" }); playDemoMelody(); } },
      { group: "Interact", label: Synth.isEnabled() ? "Mute synth audio" : "Enable synth audio", hint: "Audio", run: toggleSound },
      { group: "Interact", label: "Switch synth voice: Warm", hint: "Voice", run: () => setSynthVoice("warm") },
      { group: "Interact", label: "Switch synth voice: Chiptune", hint: "Voice", run: () => setSynthVoice("chiptune") },
      { group: "Interact", label: "Switch synth voice: Rhodes", hint: "Voice", run: () => setSynthVoice("rhodes") },
      { group: "Interact", label: "Switch synth voice: Lo-Fi", hint: "Voice", run: () => setSynthVoice("lofi") },
      { group: "Interact", label: "Roll random starter idea", hint: "Dice", run: () => { scrollToSection("about")(); showNextIdea(true); } },
      { group: "Interact", label: "Throw confetti", hint: "Fun", run: throwConfetti },
      { group: "Appearance", label: getCurrentTheme() === "dark" ? "Switch to Light mode" : "Switch to Dark mode", hint: "Theme", run: toggleTheme },
      { group: "Links", label: "Open GitHub profile", hint: "↗", run: () => window.open(SITE.github, "_blank", "noopener,noreferrer") },
      { group: "Links", label: "Copy GitHub URL", hint: "Copy", run: () => copyText(SITE.github, "GitHub URL copied") }
    ];
    if (SITE.email) {
      actions.push({ group: "Links", label: "Copy email address", hint: "Copy", run: () => copyText(SITE.email, "Email copied") });
    }
    if (SITE.linkedin) {
      actions.push({ group: "Links", label: "Open LinkedIn profile", hint: "↗", run: () => window.open(SITE.linkedin, "_blank", "noopener,noreferrer") });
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
      btn.dataset.idx = String(idx);
      const left = el("span", "palette-item-left", action.label);
      btn.append(left, el("span", "palette-item-hint", action.hint));
      btn.addEventListener("pointermove", () => {
        if (selectedIdx === idx) return;
        selectedIdx = idx;
        updatePaletteSelection();
      });
      btn.addEventListener("click", () => executePaletteAction(idx));
      paletteList.append(btn);
    });
  }

  function updatePaletteSelection() {
    paletteList.querySelectorAll(".palette-item").forEach(btn => {
      const active = Number(btn.dataset.idx) === selectedIdx;
      btn.classList.toggle("is-selected", active);
      if (active) btn.scrollIntoView({ block: "nearest" });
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
      if (match) activeLink = link;
    });
    mobileNav?.querySelectorAll("a").forEach(link => {
      link.classList.toggle("active", Boolean(id) && link.getAttribute("href") === `#${id}`);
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

  // Keep sliding indicators accurate on resize
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const activeDesktop = navWrap?.querySelector(".nav-link.active");
      if (activeDesktop) movePill(navWrap, navIndicator, activeDesktop);
      const activeFilter = filterTabsWrap?.querySelector(".filter-tab.active");
      if (activeFilter) movePill(filterTabsWrap, filterPill, activeFilter);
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
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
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

        // Hero radial dot spotlight
        if (hero) {
          const r = hero.getBoundingClientRect();
          if (r.bottom > 0) {
            hero.style.setProperty("--hx", `${((e.clientX - r.left) / r.width) * 100}%`);
            hero.style.setProperty("--hy", `${((e.clientY - r.top) / r.height) * 100}%`);
          }
        }

        // Subtle 3D tilt on synth deck
        if (deck) {
          const r = deck.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) {
            const nx = (e.clientX / window.innerWidth) - 0.5;
            const ny = (e.clientY / window.innerHeight) - 0.5;
            deck.style.setProperty("--deck-ry", `${(nx * 10).toFixed(2)}deg`);
            deck.style.setProperty("--deck-rx", `${(-ny * 8).toFixed(2)}deg`);
          }
        }

        // Card spotlight
        const card = e.target.closest(".spot-card");
        if (card) {
          const cr = card.getBoundingClientRect();
          card.style.setProperty("--sx", `${e.clientX - cr.left}px`);
          card.style.setProperty("--sy", `${e.clientY - cr.top}px`);
        }
      });
    }, { passive: true });

    // Subtle magnetic hover pull on primary CTAs
    document.querySelectorAll(".btn-magnetic").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.24;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }
})();
