import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

const SKILL_GROUPS = [
  {
    title: "Web & Programming",
    description:
      "Responsive web interfaces and lightweight scripting with clean, maintainable structure.",
    items: ["HTML & CSS", "JavaScript", "React", "Tailwind CSS", "Python", "C++"],
  },
  {
    title: "Office & Documentation",
    description:
      "Accurate records, clean formatting, and structured reporting for daily digital workflows.",
    items: [
      "Microsoft Excel",
      "Microsoft Word",
      "Spreadsheet Formulas",
      "Document Formatting",
      "Structured Reporting",
      "Data Organization",
    ],
  },
  {
    title: "UI/UX & Design",
    description:
      "Clear interface layouts, clickable prototypes, and visual assets tailored for usability.",
    items: ["Figma", "UI/UX Prototyping", "Wireframing", "ibisPaint", "CapCut"],
  },
  {
    title: "Systems & Workflow",
    description:
      "Comfortable working across modern development tools, version control, and basic networking.",
    items: [
      "Git & GitHub",
      "VS Code",
      "Ubuntu Linux",
      "Computer Networking",
      "Google Colab",
      "Dev C++",
    ],
  },
];

const JOURNEY = [
  {
    period: "Aug 2026 to Present",
    title: "D3 Informatics Engineering",
    org: "Politeknik Negeri Indramayu",
    detail:
      "Developing practical skills in programming fundamentals, computer networking, user interaction, and web technologies.",
  },
  {
    period: "Nov 2026 to Present",
    title: "Community Member",
    org: "GDG on Campus IPB & GDG Bogor",
    detail:
      "Participating in virtual Study Jam sessions covering AI tools for software development and clear project communication.",
  },
  {
    period: "Sep to Oct 2026",
    title: "CCNA: Introduction to Networks & IT Essentials",
    org: "Cisco Networking Academy",
    detail:
      "Completed foundational training in network fundamentals, hardware assembly, operating systems, and systematic troubleshooting.",
  },
  {
    period: "2024 to 2026",
    title: "Google AI Fundamentals & Communication",
    org: "Coursera",
    detail:
      "Earned three certificates covering Google AI fundamentals, English grammar, and effective professional communication.",
  },
  {
    period: "Graduated 2026",
    title: "High School Diploma (Social Sciences)",
    org: "SMAN 3 Subang",
    detail:
      "Built strong written communication, research, and analytical habits prior to transitioning into computing.",
  },
];

const PROJECTS = [
  {
    title: "Youngvest",
    category: "Web App",
    stack: ["HTML", "CSS", "JavaScript", "ibisPaint"],
    summary:
      "Personal habit and journal web app with custom artwork, dynamic themes that shift throughout the day, framed photo entries, and streak tracking.",
    repoUrl: "https://github.com/alisya-putri/youngvest",
    repoLabel: "View on GitHub",
  },
  {
    title: "Cozy Gadget Fixer",
    category: "Web App",
    stack: ["HTML", "CSS", "JavaScript"],
    summary:
      "Retro pixel art browser game simulating a repair workbench for routers, cables, and mobile devices with guided diagnostics.",
    repoUrl: "https://github.com/alisya-putri/cozy-gadget-fixer",
    repoLabel: "View on GitHub",
  },
  {
    title: "Hand Gesture Recognition",
    category: "Python & AI",
    stack: ["Python", "OpenCV", "MediaPipe"],
    summary:
      "Computer vision application enabling live webcam hand tracking and gesture detection, built for an interactive campus event.",
    repoUrl: "https://github.com/alisya-putri/hand-gesture-trend-blur",
    repoLabel: "View on GitHub",
  },
  {
    title: "Campus Canteen Mobile Prototype",
    category: "UI/UX",
    stack: ["Figma", "Prototyping", "Mobile UI"],
    summary:
      "Interactive mobile interface prototype streamlining menu discovery, order customization, and checkout flow.",
    repoUrl: "https://github.com/alisya-putri/uiux-kantin-kampus",
    repoLabel: "View on GitHub",
  },
  {
    title: "Bus Ticket Management System",
    category: "Python & AI",
    stack: ["Python", "File I/O", "Reporting"],
    summary:
      "Console application using local file storage for seat map rendering, CRUD record operations, search filters, input validation, and structured summaries.",
    repoUrl: "https://github.com/alisya-putri/aplikasi-tiket-bus-antarkota",
    repoLabel: "View on GitHub",
  },
  {
    title: "Student Record Management CLI",
    category: "Python & AI",
    stack: ["Python", "Validation", "Formatted Tables"],
    summary:
      "Modular terminal tool built for consistent record keeping, automated ID validation, and readable tabular output.",
    repoUrl: "https://github.com/alisya-putri?tab=repositories",
    repoLabel: "Browse GitHub",
  },
];

const CATEGORIES = ["All", "Web App", "Python & AI", "UI/UX"];

function ArrowUpRightIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function ParticleFlowBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const PALETTE = [
      "rgba(225, 29, 72, 0.34)",
      "rgba(244, 63, 94, 0.27)",
      "rgba(251, 113, 133, 0.22)",
      "rgba(254, 205, 211, 0.16)",
    ];

    const PARTICLE_COUNT = 950;
    let particles = [];

    const createParticle = (initial) => {
      const depth = Math.random();
      return {
        x: initial ? Math.random() * width : -10,
        y: Math.random() * height,
        size: 0.8 + depth * 1.4,
        speedX: 0.18 + depth * 0.58,
        speedY: (Math.random() - 0.5) * 0.08,
        colorIndex: Math.floor(Math.random() * PALETTE.length),
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(true)
      );
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let c = 0; c < PALETTE.length; c += 1) {
        ctx.fillStyle = PALETTE[c];
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          if (p.colorIndex !== c) continue;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
    };

    const tick = () => {
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x > width + 10) {
          p.x = -10;
          p.y = Math.random() * height;
        }
        if (p.y < -8) p.y = height + 8;
        if (p.y > height + 8) p.y = -8;
      }

      drawFrame();
      frameId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame();

    if (!prefersReducedMotion) {
      frameId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

function ProfileCard() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      className="mx-auto w-full max-w-sm"
      style={{ perspective: "1000px" }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1a0b12]/90 via-[#12070c]/95 to-[#0b0608]/95 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for Work
          </span>
          <span className="text-[11px] font-medium text-zinc-400">
            West Java, ID
          </span>
        </div>

        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-rose-300/25 bg-gradient-to-br from-rose-700 to-rose-900 font-display text-xl font-bold text-white shadow-lg shadow-rose-950/60">
            AP
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Alisya Putri
            </h2>
            <p className="text-xs text-rose-200/85">
              D3 Informatics Engineering
            </p>
            <p className="text-[11px] text-zinc-400">
              Politeknik Negeri Indramayu
            </p>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-white/10 pt-4 text-xs">
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Focus</span>
            <span className="text-right font-medium text-zinc-100">
              Web, UI/UX & Office Docs
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Productivity</span>
            <span className="text-right font-medium text-zinc-100">
              Excel, Word, Figma, VS Code
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Languages</span>
            <span className="text-right font-medium text-zinc-100">
              Indonesian, English
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
          <div className="rounded-xl bg-white/[0.04] px-2 py-2.5">
            <p className="font-display text-base font-bold text-white">6+</p>
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">
              Projects
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] px-2 py-2.5">
            <p className="font-display text-base font-bold text-white">5</p>
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">
              Credentials
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] px-2 py-2.5">
            <p className="font-display text-base font-bold text-white">
              Remote
            </p>
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">
              Ready
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0b0608] text-rose-50 selection:bg-rose-600/40 selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        html { scroll-behavior: smooth; }
        body {
          background-color: #0b0608;
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
          margin: 0;
        }
        .font-display { font-family: 'Outfit', system-ui, sans-serif; }
      `}</style>

      <ParticleFlowBackground />

      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(190,18,60,0.16),transparent_55%)]"
        aria-hidden="true"
      />

      <header className="fixed left-0 right-0 top-4 z-50 px-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-[#12070c]/80 px-5 py-2.5 shadow-lg shadow-black/40 backdrop-blur-md">
          <a
            href="#about"
            className="font-display text-sm font-bold tracking-tight text-white sm:text-base"
          >
            Alisya Putri<span className="text-rose-500">.</span>
          </a>

          <nav className="hidden items-center gap-6 sm:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-zinc-300 transition hover:text-white sm:text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-rose-700 to-rose-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-rose-950/50 transition hover:brightness-110 sm:text-sm"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-zinc-200 sm:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <nav className="mx-auto mt-2 flex max-w-5xl flex-col gap-1.5 rounded-2xl border border-white/10 bg-[#12070c]/95 p-4 backdrop-blur-md sm:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-full bg-gradient-to-r from-rose-700 to-rose-500 px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Contact
            </a>
          </nav>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <section
          id="about"
          className="grid items-center gap-10 pb-20 md:grid-cols-12 md:gap-10 md:pb-28"
        >
          <div className="md:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-3.5 py-1.5 text-xs font-medium text-rose-200">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              Open to Remote & Freelance Collaboration
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {"Hi, I'm "}
              <span className="bg-gradient-to-r from-rose-400 via-rose-200 to-white bg-clip-text text-transparent">
                Alisya Putri
              </span>
            </h1>

            <p className="mt-3 text-base font-medium text-rose-200/90 sm:text-lg">
              Web Interfaces, Python Tools & Structured Digital Documentation
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              D3 Informatics Engineering student at Politeknik Negeri Indramayu
              with a careful eye for detail. I build responsive web interfaces,
              UI/UX prototypes, and practical Python scripts, alongside accurate
              spreadsheet and document preparation using Microsoft Excel and
              Word.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-700 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-950/50 transition hover:brightness-110"
              >
                View Selected Work
                <ArrowUpRightIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/alisya-putri-05b70b319"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-100 backdrop-blur-sm transition hover:border-rose-300/40 hover:bg-rose-500/10"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href="https://github.com/alisya-putri"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-100 backdrop-blur-sm transition hover:border-rose-300/40 hover:bg-rose-500/10"
              >
                <GitHubIcon />
                GitHub
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <ProfileCard />
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 py-12">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
              Capabilities
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Skills & Tools
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-white/10 bg-[#14080e]/75 p-6 backdrop-blur-md transition hover:border-rose-400/35"
              >
                <h3 className="font-display text-lg font-bold text-white">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-rose-300/20 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 py-16">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
              Background
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Education & Credentials
            </h2>
          </div>

          <div className="space-y-4 border-l border-rose-500/30 pl-5 sm:pl-7">
            {JOURNEY.map((entry) => (
              <div
                key={`${entry.title}-${entry.org}`}
                className="relative rounded-2xl border border-white/10 bg-[#14080e]/75 p-5 backdrop-blur-md transition hover:border-rose-400/35"
              >
                <span
                  className="absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-[#0b0608] bg-rose-500 sm:-left-[35px]"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold text-rose-300">
                  {entry.period}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {entry.title}
                </h3>
                <p className="text-sm font-medium text-zinc-300">
                  {entry.org}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {entry.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 py-12">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
                Selected Work
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
                Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeCategory === category
                      ? "bg-rose-600 text-white shadow-md shadow-rose-950/50"
                      : "border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-rose-300/35 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-[#1a0b12]/80 to-[#11060b]/90 p-6 backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:border-rose-400/40 hover:shadow-xl hover:shadow-black/40"
              >
                <div>
                  <span className="inline-block rounded-full border border-rose-300/20 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-200">
                    {project.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-300/25 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-100 transition hover:border-rose-400/60 hover:bg-rose-500/20 hover:text-white"
                  >
                    <GitHubIcon />
                    {project.repoLabel}
                    <ArrowUpRightIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pt-16">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#1c0a12]/90 via-[#14070d]/95 to-[#1c0a12]/90 p-8 text-center backdrop-blur-md sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {"Let's collaborate on your next project"}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Available for remote freelance work across web interfaces, UI/UX
              prototyping, Python tools, and organized spreadsheet or document
              support.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="https://www.linkedin.com/in/alisya-putri-05b70b319"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-700 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-950/50 transition hover:brightness-110"
              >
                <LinkedInIcon />
                Message on LinkedIn
                <ArrowUpRightIcon />
              </a>
              <a
                href="https://github.com/alisya-putri"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-rose-300/40 hover:bg-rose-500/10"
              >
                <GitHubIcon />
                View GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-zinc-400">
        <span>
          {"© 2026 Alisya Putri • Web Development, UI/UX & Digital Documentation • "}
        </span>
        <a
          href="https://github.com/alisya-putri/web-portofolio"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-rose-300 transition hover:text-rose-200"
        >
          Portfolio Source on GitHub
        </a>
      </footer>
    </div>
  );
}