const DATA_FILES = {
  profile: 'data/profile.json',
  projects: 'data/projects.json',
  updates: 'data/updates.json'
};

async function loadJson(path, fallback) {
  try {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not load ${path}`);
    return await response.json();
  } catch (error) {
    console.warn(error);
    return fallback;
  }
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element && typeof value === 'string') element.textContent = value;
}

function renderProfile(profile) {
  document.title = `${profile.name} — Developer Portfolio`;
  setText('hero-intro', profile.intro);
  setText('about-text', profile.about);
  setText('current-focus', profile.currentFocus);
  setText('education', profile.education);
  setText('location', profile.location);
  setText('now-title', profile.nowTitle);
  setText('now-description', profile.nowDescription);
  const emailLink = document.getElementById('email-link');
  if (emailLink && profile.email) emailLink.href = `mailto:${profile.email}`;
  const skills = document.getElementById('skills-list');
  if (skills) {
    skills.replaceChildren();
    (profile.skills || []).forEach(skill => {
      const item = document.createElement('span');
      item.textContent = skill;
      skills.append(item);
    });
  }
  const socials = document.getElementById('social-links');
  if (socials) {
    socials.replaceChildren();
    (profile.socials || []).forEach(social => {
      const link = document.createElement('a');
      link.href = social.url;
      link.textContent = `${social.label} ↗`;
      link.target = '_blank';
      link.rel = 'noreferrer';
      socials.append(link);
    });
  }
}

function renderProjects(projects) {
  const container = document.getElementById('project-grid');
  if (!container) return;
  container.replaceChildren();
  const visible = projects.filter(project => project.visible !== false);
  if (!visible.length) {
    container.innerHTML = '<div class="empty-state">Projects are being prepared. Check back soon.</div>';
    return;
  }
  visible.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    const top = document.createElement('div');
    top.className = 'project-top';
    top.innerHTML = `<span>PROJECT / ${String(index + 1).padStart(2, '0')}</span><span>${project.year || ''}</span>`;
    const title = document.createElement('h3'); title.textContent = project.name;
    const description = document.createElement('p'); description.textContent = project.description;
    const tags = document.createElement('div'); tags.className = 'tag-row';
    (project.tags || []).forEach(tag => { const item = document.createElement('span'); item.className = 'tag'; item.textContent = tag; tags.append(item); });
    card.append(top, title, description, tags);
    if (project.url) {
      const link = document.createElement('a'); link.className = 'project-link'; link.href = project.url; link.target = '_blank'; link.rel = 'noreferrer'; link.setAttribute('aria-label', `View ${project.name}`); link.textContent = '↗'; card.append(link);
    }
    container.append(card);
  });
}

function renderUpdates(updates) {
  const container = document.getElementById('journal-list');
  if (!container) return;
  container.replaceChildren();
  const sorted = [...updates].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  if (!sorted.length) {
    container.innerHTML = '<div class="empty-state">The first entry will appear here soon.</div>';
    return;
  }
  sorted.forEach(update => {
    const entry = document.createElement('article'); entry.className = 'journal-entry';
    const date = document.createElement('span'); date.className = 'journal-date'; date.textContent = update.label || update.date;
    const content = document.createElement('div');
    const title = document.createElement('h3'); title.textContent = update.title;
    const summary = document.createElement('p'); summary.textContent = update.summary;
    content.append(title, summary);
    const arrow = document.createElement('span'); arrow.className = 'journal-arrow'; arrow.textContent = '↗';
    entry.append(date, content, arrow); container.append(entry);
  });
}

async function init() {
  const [profile, projects, updates] = await Promise.all([
    loadJson(DATA_FILES.profile, {}),
    loadJson(DATA_FILES.projects, []),
    loadJson(DATA_FILES.updates, [])
  ]);
  renderProfile(profile);
  renderProjects(projects);
  renderUpdates(updates);
  setText('year', String(new Date().getFullYear()));
}

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

init();

// Visual life: scroll progress, pointer parallax, ripples and soft spotlights
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

// Delegated, so cards rendered later from JSON are covered too
document.addEventListener('pointermove', event => {
  const panel = event.target.closest('.project-card, .now-panel, .contact-section');
  if (panel) {
    const box = panel.getBoundingClientRect();
    panel.style.setProperty('--x', `${event.clientX - box.left}px`);
    panel.style.setProperty('--y', `${event.clientY - box.top}px`);
  }
  if (calm.matches || event.pointerType === 'touch') return;
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;
  document.querySelectorAll('.fluid').forEach(blob => {
    const depth = parseFloat(getComputedStyle(blob).getPropertyValue('--d')) || 0;
    blob.style.setProperty('--mx', `${x * depth}px`);
    blob.style.setProperty('--my', `${y * depth}px`);
  });
});

const art = document.querySelector('.hero-art');
art?.addEventListener('click', event => {
  const box = art.getBoundingClientRect();
  const ring = document.createElement('span');
  ring.className = 'ripple';
  ring.style.left = `${event.clientX - box.left}px`;
  ring.style.top = `${event.clientY - box.top}px`;
  art.append(ring);
  ring.addEventListener('animationend', () => ring.remove());
});
