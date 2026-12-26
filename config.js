window.PORTFOLIO_CONFIG = {
  monogram: "MD",
  name: "Marouane Drioueche",
  handle: "mdriouec",
  role: "Développement Informatique Student",
  institution: "FPL",
  institutionFull: "Faculté Polydisciplinaire de Larache",
  photo: "images/potato.jpg",
  photoAlt: "Portrait of Marouane Drioueche",

  availability: {
    open: true,
    badge: "Open to Internship · Web, Systems & DevOps"
  },

  // Leave blank until ready to publish direct contact details
  email: "",
  links: {
    github: "",
    linkedin: "",
    cv: ""
  },

  terminalTabs: {
    whoami: [
      { prompt: "$ ", cmd: "whoami" },
      { out: "marouane drioueche — Développement Informatique @ FPL", accent: "cyan" },
      { prompt: "$ ", cmd: "cat education.txt" },
      { out: "Bac PC · Bac SVT · 1337 Med Pool (2024) · FPL Larache" },
      { prompt: "$ ", cmd: "cat status.txt" },
      { out: "open to internship & learning every day", accent: "emerald" }
    ],
    stack: [
      { prompt: "$ ", cmd: "cat stack.yml" },
      { out: "languages: [C, C++]", accent: "cyan" },
      { out: "web:       [HTML, CSS, JavaScript, PHP]" },
      { out: "database:  [MySQL]" },
      { out: "systems:   [Linux, Bash]", accent: "emerald" }
    ],
    focus: [
      { prompt: "$ ", cmd: "cat learning.txt" },
      { out: "→ building real projects beyond this portfolio", accent: "cyan" },
      { out: "→ deepening web backend & SQL fundamentals" },
      { out: "→ learning Git workflows, Docker & CI/CD basics", accent: "emerald" }
    ]
  },

  skillGroups: [
    {
      id: "languages",
      icon: "code",
      title: "Languages",
      subtitle: "Core programming fundamentals",
      items: [
        { name: "C", level: "Core" },
        { name: "C++", level: "Core" }
      ]
    },
    {
      id: "web",
      icon: "database",
      title: "Web & Database",
      subtitle: "Frontend, backend & SQL",
      items: [
        { name: "HTML", level: "Markup" },
        { name: "CSS", level: "Styling & Layout" },
        { name: "JavaScript", level: "Interactivity" },
        { name: "PHP", level: "Backend" },
        { name: "MySQL", level: "Relational DB" }
      ]
    },
    {
      id: "systems",
      icon: "terminal",
      title: "Systems & Shell",
      subtitle: "Daily OS & command line",
      items: [
        { name: "Linux", level: "Regular use" },
        { name: "Bash", level: "Regular CLI use" }
      ]
    }
  ],

  learningTrack: [
    { name: "Git & GitHub Workflows", status: "Learning" },
    { name: "Docker & Containers", status: "Next up" },
    { name: "CI/CD Basics", status: "Exploring" },
    { name: "Full-Stack Projects", status: "Building" }
  ],

  projects: [
    {
      featured: true,
      title: "Personal Portfolio Website",
      category: "Static Web · HTML / CSS / JS",
      status: "Live",
      summary:
        "My only project right now — this portfolio website built to present my skills, education, and honest journey cleanly across desktop and mobile.",
      highlights: [
        "Dark and light theme toggle saved with localStorage",
        "Config-driven sections for skills, projects, terminal tabs, and timeline",
        "Interactive terminal tabs and filterable skill categories",
        "Accessible navigation and responsive layout"
      ],
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      repoUrl: "",
      demoUrl: "",
      architecture: [
        {
          icon: "code",
          name: "HTML5 Structure",
          detail: "Semantic layout & accessible markup",
          layer: "Markup"
        },
        {
          icon: "server",
          name: "CSS3 Design System",
          detail: "Theme tokens, grid & responsive styles",
          layer: "Style"
        },
        {
          icon: "terminal",
          name: "Vanilla JS + Config",
          detail: "script.js hydrates data from config.js",
          layer: "Logic"
        }
      ],
      envNote: "Runs directly in the browser as static files (HTML, CSS, JS) — no build step required."
    }
  ],

  journey: [
    {
      period: "Current",
      badge: "In Progress",
      badgeTone: "emerald",
      title: "Développement Informatique",
      organization: "Faculté Polydisciplinaire de Larache (FPL)",
      description:
        "Currently studying computer development at FPL Larache, building solid foundations in C, C++, HTML, CSS, JavaScript, PHP, MySQL, and Linux."
    },
    {
      period: "2024",
      badge: "Not Selected",
      badgeTone: "",
      title: "1337 Med Pool (Piscine)",
      organization: "1337 Coding School — Med Campus",
      description:
        "Took part in the intensive 1337 Med Pool in 2024. I didn't pass the selection, but the experience challenged my problem-solving, C programming, and Linux/Bash habits under pressure."
    },
    {
      period: "Baccalauréat",
      badge: "Completed",
      badgeTone: "cyan",
      title: "Baccalauréat — SVT",
      organization: "Sciences de la Vie et de la Terre",
      description: "Earned my Baccalauréat in Sciences de la Vie et de la Terre (Bac SVT)."
    },
    {
      period: "Baccalauréat",
      badge: "Completed",
      badgeTone: "cyan",
      title: "Baccalauréat — PC",
      organization: "Sciences Physiques",
      description: "Earned my Baccalauréat in Sciences Physiques (Bac PC)."
    }
  ]
};
