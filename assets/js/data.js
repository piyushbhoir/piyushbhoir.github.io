/* ==========================================================================
   Single Source of Truth — Edit this file to update your portfolio.
   Everything stays honest and easy to update as your skills grow.
   ========================================================================== */

const SITE = {
  firstName: "Piyush",
  lastName: "Bhoir",
  role: "First-year computer engineering student",
  location: "Mumbai, Maharashtra, India",
  timezone: "Asia/Kolkata",
  status: "First-year · Building my foundations",
  intro:
    "I'm building strong software foundations and exploring how AI, code, and modern tools can solve real problems.",
  about:
    "I'm a first-year B.Tech Computer Engineering student at Don Bosco Institute of Technology (DBIT), Mumbai. I like understanding how systems work, exploring unfamiliar tools, and working through technical problems instead of stopping at surface answers.",
  nowTitle: "Building the fundamentals.",
  nowText:
    "I'm practising C++ and Python while strengthening my HTML, CSS, and JavaScript skills. My current goal is to build a strong foundation, explore different areas of computer science, and prepare for meaningful internship opportunities.",

  // Links — leave "" to hide a button until it's ready
  github: "https://github.com/piyushbhoir",
  email: "",
  linkedin: "",

  // Rotating hero subtitle phrases
  rolePhrases: [
    "Computer engineering student",
    "Learning C++, Python & JavaScript",
    "Exploring software & artificial intelligence",
    "Experimenting & iterating in public"
  ],

  // Key facts in the About grid
  facts: [
    { label: "Stage", value: "First-year student" },
    { label: "Field", value: "Computer Engineering" },
    { label: "College", value: "Don Bosco Institute of Technology" },
    { label: "Based in", value: "Mumbai, Maharashtra" }
  ],

  // Skills and tools — learning stages are stated honestly.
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
      name: "C++",
      abbr: "C++",
      category: "Languages",
      focus: "Core fundamentals",
      description:
        "Currently learning structured programming, variables, loops, functions, classes, and the fundamentals of memory and problem solving.",
      file: "main.cpp",
      code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Keep learning and building.\\n";\n    return 0;\n}`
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
    },
    {
      name: "Visual Studio Code",
      abbr: "VS",
      category: "Tools",
      focus: "Editing & debugging",
      description:
        "My primary code editor for writing, organising, debugging, and testing experiments across web and programming projects.",
      file: "settings.json",
      code: `{\n  "editor.formatOnSave": true,\n  "editor.tabSize": 2\n}`
    },
    {
      name: "Windows",
      abbr: "Win",
      category: "Tools",
      focus: "Development environment",
      description:
        "The operating system I use for local development, browser testing, Git workflows, and general technical experimentation.",
      file: "README.txt",
      code: `Development environment\n- VS Code\n- Git and GitHub\n- Browser developer tools`
    },
    {
      name: "LLMs",
      abbr: "AI",
      category: "AI & Emerging",
      focus: "Exploring AI-assisted workflows",
      description:
        "Exploring how large language models can help with research, debugging, documentation, and productive coding workflows while verifying their output independently.",
      file: "prompt.md",
      code: `Context:\n- State the goal clearly\n- Provide relevant constraints\n- Ask for a concise, verifiable result`
    },
    {
      name: "Prompt Engineering",
      abbr: "PE",
      category: "AI & Emerging",
      focus: "Clear human-AI communication",
      description:
        "Practising structured prompts that include context, constraints, examples, and validation criteria when working with AI tools.",
      file: "prompt.txt",
      code: `Act as a patient programming mentor.\nExplain the concept, show one small example,\nthen give me one problem to solve myself.`
    },
    {
      name: "MCP",
      abbr: "MCP",
      category: "AI & Emerging",
      focus: "Model context exploration",
      description:
        "Exploring the Model Context Protocol and how structured tools and context can connect AI systems with external capabilities.",
      file: "notes.md",
      code: `# Model Context Protocol\n- Learn what servers expose\n- Understand tool inputs\n- Validate every returned result`
    }
  ],

  // Random starter prompt generator (explicitly labeled as ideas, NOT built projects)
  ideaPrompts: [
    { idea: "A Python script that sorts messy Downloads folders by file type.", tag: "Python · Automation" },
    { idea: "A C++ number-guessing game with difficulty levels and score tracking.", tag: "C++ · Fundamentals" },
    { idea: "A browser-based metronome with tap tempo using the Web Audio API.", tag: "JavaScript · Music" },
    { idea: "A tiny terminal countdown timer with a bell sound when time runs out.", tag: "Python · CLI" },
    { idea: "A keyboard chord finder that highlights keys pressed in real time.", tag: "HTML/CSS/JS · Music" },
    { idea: "A flashcard quiz runner that reads plain text Q&A files.", tag: "Python · Study tool" },
    { idea: "A unit converter in C++ that teaches clean menu loops and functions.", tag: "C++ · Practice" }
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
