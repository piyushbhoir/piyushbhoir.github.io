/* ==========================================================================
   Single Source of Truth — Edit this file to update your portfolio.
   Everything stays honest and easy to extend as you build real projects.
   ========================================================================== */

const SITE = {
  firstName: "Piyush",
  lastName: "Bhoir",
  role: "First-year computer engineering student",
  location: "Maharashtra, India",
  timezone: "Asia/Kolkata",
  status: "Fresh starter · Learning in public",
  intro: "I learn by building. Small, useful things first, then bigger ones.",
  about:
    "I'm a first-year computer engineering student in Maharashtra, interested in software, automation and music. I experiment, break things and make the next version better.",
  nowTitle: "Starting from square one.",
  nowText:
    "Focused on core programming fundamentals right now. No published projects yet — this space will fill up as I ship my first real builds.",

  // Links — leave "" to hide a button until it's ready
  github: "https://github.com/piyushbhoir",
  email: "",
  linkedin: "",

  // Rotating hero subtitle phrases
  rolePhrases: [
    "Computer engineering student",
    "Learning Python, C & JavaScript",
    "Into software, automation & music",
    "Experimenting & iterating in public"
  ],

  // Key facts in the About grid
  facts: [
    { label: "Stage", value: "First-year student" },
    { label: "Field", value: "Computer Engineering" },
    { label: "Based in", value: "Maharashtra, India" },
    { label: "Interests", value: "Software, automation & music" }
  ],

  // Skills — strictly the stack listed in the repo (content.js & PROFILE.md)
  skills: [
    {
      name: "Python",
      abbr: "Py",
      category: "Languages",
      focus: "Automation & scripting",
      description:
        "Clear, readable syntax that makes experimenting quick — great for learning logic, writing small scripts, and automating repetitive tasks.",
      file: "hello.py",
      code: `def greet(name):\n    return f"Hello, {name}! Keep building."\n\nprint(greet("Piyush"))`
    },
    {
      name: "C",
      abbr: "C",
      category: "Languages",
      focus: "Core fundamentals",
      description:
        "Close to the hardware — ideal for understanding memory, pointers, loops, and how software actually executes beneath higher-level languages.",
      file: "main.c",
      code: `#include <stdio.h>\n\nint main(void) {\n    printf("Step 1: master the basics.\\n");\n    return 0;\n}`
    },
    {
      name: "JavaScript",
      abbr: "JS",
      category: "Languages",
      focus: "Interactive web & audio",
      description:
        "The language powering this entire page — from the tactile Web Audio keycaps and waveform scope to the live terminal and command palette.",
      file: "synth.js",
      code: `const notes = ["C4", "D4", "E4", "G4", "A4", "C5"];\nconst pick = i => notes[i % notes.length];\n\nconsole.log("Playing:", pick(0));`
    },
    {
      name: "HTML",
      abbr: "<>",
      category: "Web",
      focus: "Semantic structure",
      description:
        "Clean, accessible markup that gives every section, button, keyboard shortcut, and screen-reader landmark a clear meaning.",
      file: "index.html",
      code: `<section aria-labelledby="about-title">\n  <h2 id="about-title">About me</h2>\n  <p>I learn by building.</p>\n</section>`
    },
    {
      name: "CSS",
      abbr: "{ }",
      category: "Web",
      focus: "Layout, tokens & motion",
      description:
        "Responsive grids, light/dark custom properties, subtle transitions, and high-contrast typography without heavy frameworks.",
      file: "theme.css",
      code: `:root {\n  --bg: #faf7f2;\n  --accent: #c93f0e;\n  --ease: cubic-bezier(.22, 1, .36, 1);\n}`
    },
    {
      name: "Git",
      abbr: "gt",
      category: "Tools",
      focus: "Version control",
      description:
        "Snapshots, branches, and clean commit history so experimenting and breaking things always comes with a safe rewind button.",
      file: "workflow.sh",
      code: `git status\ngit add -A\ngit commit -m "Keep iterating"`
    },
    {
      name: "GitHub",
      abbr: "gh",
      category: "Tools",
      focus: "Open learning & hosting",
      description:
        "Where this site lives via GitHub Pages — a place to track progress, learn from others' code, and publish work as it grows.",
      file: "remote.sh",
      code: `git push origin main\n# live -> piyushbhoir.github.io`
    }
  ],

  // Random starter prompt generator (explicitly labeled as ideas, NOT built projects)
  ideaPrompts: [
    { idea: "A Python script that sorts messy Downloads folders by file type.", tag: "Python · Automation" },
    { idea: "A minimal C number-guessing game with difficulty levels and high scores.", tag: "C · Fundamentals" },
    { idea: "A browser-based metronome with tap tempo using the Web Audio API.", tag: "JavaScript · Music" },
    { idea: "A tiny terminal countdown timer with a bell sound when time runs out.", tag: "Python · CLI" },
    { idea: "A keyboard chord finder that highlights keys pressed in real time.", tag: "HTML/CSS/JS · Music" },
    { idea: "A flashcard quiz runner that reads plain text Q&A files.", tag: "Python · Study tool" },
    { idea: "A unit converter in C that teaches clean menu loops and functions.", tag: "C · Practice" }
  ],

  // Journal / learning log — newest first
  journal: [
    {
      date: "Dec 2026",
      tag: "Milestone",
      title: "Started this portfolio",
      text: "Started this portfolio to keep my work and progress in one place."
    }
  ],

  // Leave empty while starting fresh. When you ship a real project, add an object here:
  // { name: "Project Name", status: "Live", description: "...", tags: ["Python"], url: "https://..." }
  projects: []
};
