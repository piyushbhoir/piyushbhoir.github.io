(() => {
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const add = (tag, cls, parent = document.body, text = "") => { const e = document.createElement(tag); e.className = cls; e.textContent = text; parent.append(e); return e; };
const all = s => document.querySelectorAll(s);

add("div", "load", document.body, SITE.firstName.toUpperCase()).setAttribute("aria-hidden", "true");
const bar = add("div", "bar");
addEventListener("scroll", () => bar.style.scale = `${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)} 1`, { passive: true });

// Name letters bounce
const name = document.getElementById("first");
name.setAttribute("aria-label", SITE.firstName);
name.textContent = "";
[...SITE.firstName].forEach((c, i) => add("span", "", name, c).style.setProperty("--i", i));

// Scroll reveals
const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); seen.unobserve(x.target); } }));
all("main h2, .about, .chips, .card, .row, footer h2").forEach(e => { e.classList.add("show"); seen.observe(e); });

// Keycaps play notes
let audio, sound = true;
const notes = [262, 294, 330, 392, 440, 523, 587, 659, 784];
function play(i) {
  if (!sound) return;
  audio ||= new AudioContext(); audio.resume();
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = "triangle"; o.frequency.value = notes[i % notes.length];
  g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .5);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .5);
}
const keys = [...all(".key")];
keys.forEach((k, i) => k.addEventListener("click", () => play(i)));
addEventListener("keydown", e => {
  if (e.repeat || e.ctrlKey || e.metaKey) return;
  const i = keys.findIndex(k => k.textContent === e.key.toUpperCase());
  if (i >= 0) play(i);
});

function party() {
  if (calm) return;
  for (let i = 0; i < 90; i++) {
    const p = add("i", "pop");
    p.style.cssText = `left:50%;top:50%;background:${["#ff5a1f", "#ffc42e", "#fff3e6", "#1b0f0a"][i % 4]}`;
    p.animate([{ transform: "none" }, { transform: `translate(${(Math.random() - .5) * innerWidth}px,${(Math.random() - .3) * innerHeight}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }], { duration: 1400, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => p.remove();
  }
}

// Command menu (Ctrl/Cmd + K)
const menu = add("dialog", "");
const open = () => menu.open ? menu.close() : menu.showModal();
const go = id => () => document.getElementById(id).scrollIntoView();
[["About me", go("about")], ["My work", go("work")], ["Journal", go("journal")], ["Contact", go("contact")],
 ["Toggle night mode", () => document.body.classList.toggle("night")],
 ["Toggle key sounds", () => sound = !sound], ["Throw confetti", party],
 ["Open GitHub", () => window.open(SITE.github, "_blank", "noopener")]]
.forEach(([label, run]) => add("button", "", menu, label).onclick = () => { menu.close(); run(); });
add("button", "menu-btn", document.body, "Menu  Ctrl K").onclick = open;
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); } });

// Tilt, spotlight, cursor
const dot = fine && !calm ? add("div", "dot") : null;
const mouse = { x: -999, y: -999 };
addEventListener("pointermove", e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  if (calm) return;
  if (dot) { dot.style.translate = `${e.clientX}px ${e.clientY}px`; dot.classList.toggle("big", !!e.target.closest("a,button")); }
  const k = document.getElementById("keys");
  k.style.setProperty("--ry", `${(e.clientX / innerWidth - .5) * 36}deg`);
  k.style.setProperty("--rx", `${(.5 - e.clientY / innerHeight) * 28}deg`);
});
all(".card").forEach(c => {
  c.onpointermove = e => {
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.setProperty("--x", x + "px"); c.style.setProperty("--y", y + "px");
    if (!calm) { c.style.setProperty("--ry", `${(x / r.width - .5) * 14}deg`); c.style.setProperty("--rx", `${(.5 - y / r.height) * 14}deg`); }
  };
  c.onpointerleave = () => ["--rx", "--ry", "--x", "--y"].forEach(v => c.style.removeProperty(v));
});

// Particle network in the hero that avoids the pointer
if (calm) return;
const hero = document.querySelector(".hero"), cv = add("canvas", "", hero), ctx = cv.getContext("2d");
cv.id = "sky"; cv.setAttribute("aria-hidden", "true");
const size = () => { cv.width = hero.clientWidth; cv.height = hero.clientHeight; };
size(); addEventListener("resize", size);
const dots = Array.from({ length: fine ? 70 : 30 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, vx: Math.random() - .5, vy: Math.random() - .5 }));
(function draw() {
  requestAnimationFrame(draw);
  const top = hero.getBoundingClientRect();
  if (top.bottom < 0) return;
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = "#fff3e6aa"; ctx.strokeStyle = "#fff3e6";
  dots.forEach((d, i) => {
    d.x = (d.x + d.vx + cv.width) % cv.width; d.y = (d.y + d.vy + cv.height) % cv.height;
    const dx = d.x - mouse.x, dy = d.y - (mouse.y - top.top), far = Math.hypot(dx, dy);
    if (far < 130 && far) { d.x += dx / far * 3; d.y += dy / far * 3; }
    ctx.globalAlpha = 1; ctx.fillRect(d.x, d.y, 3, 3);
    for (const o of dots.slice(i + 1)) {
      const gap = Math.hypot(d.x - o.x, d.y - o.y);
      if (gap < 120) { ctx.globalAlpha = (1 - gap / 120) * .4; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke(); }
    }
  });
})();
})();
