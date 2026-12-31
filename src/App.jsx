import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
];

const SKILL_GROUPS = [
  {
    title: "Programming & Web",
    items: ["Python", "C++", "JavaScript", "HTML & CSS", "React", "Tailwind CSS"],
  },
  {
    title: "Systems & Networking",
    items: ["Ubuntu Linux", "Computer Networking", "CCNA: ITN", "PC Hardware", "Git & GitHub"],
  },
  {
    title: "Design & Tools",
    items: ["Figma UI/UX", "VS Code", "Dev-C++", "Google Colab", "ibisPaint", "CapCut"],
  },
];

const JOURNEY = [
  {
    period: "Aug 2026 – Present",
    title: "D3 Informatics Engineering — Class TI-1A",
    org: "Politeknik Negeri Indramayu",
    detail:
      "Focusing on programming fundamentals, computer networking, UI/UX interaction, and web development.",
  },
  {
    period: "Nov 2026 – Present",
    title: "Active Member",
    org: "GDG on Campus IPB & GDG Bogor",
    detail:
      "Joining virtual Study Jam sessions covering project pitching and AI-assisted software development.",
  },
  {
    period: "Sep – Oct 2026",
    title: "CCNA: ITN & IT Essentials 8",
    org: "Cisco Networking Academy",
    detail:
      "Completed foundational coursework in networking protocols, switching basics, and hardware troubleshooting.",
  },
  {
    period: "2024 – 2026",
    title: "Google AI Fundamentals & Communication Certificates",
    org: "Coursera",
    detail:
      "Earned three certificates covering Google AI fundamentals, English grammar, and effective communication.",
  },
  {
    period: "Graduated 2026",
    title: "Social Sciences Track",
    org: "SMAN 3 Subang",
    detail:
      "Built strong analytical and communication habits before transitioning into Informatics Engineering.",
  },
];

const PROJECTS = [
  {
    title: "Youngvest",
    category: "Web App",
    stack: ["HTML/CSS/JS", "ibisPaint", "Web App"],
    summary:
      "Japanese-game-inspired habit and journal web app with custom frog and pond artwork, dynamic time-of-day themes, stamp-framed journal pages, and streak tracking.",
  },
  {
    title: "Cozy Gadget Fixer",
    category: "Web App",
    stack: ["HTML", "CSS", "JavaScript"],
    summary:
      "Retro pixel-art browser game simulating a repair workbench for fixing Wi-Fi routers, LAN cables, and smartphones with sticker decoration.",
  },
  {
    title: "Hand Gesture Recognition",
    category: "Python & AI",
    stack: ["Python", "OpenCV", "MediaPipe"],
    summary:
      "Real-time hand tracking and gesture detection app built for PKKMB campus orientation.",
  },
  {
    title: "Campus Canteen App Prototype",
    category: "UI/UX",
    stack: ["Figma", "Prototyping", "Mobile UI"],
    summary:
      "Interactive mobile UI/UX flow designed to streamline menu browsing and ordering at the campus canteen.",
  },
  {
    title: "Bus Ticket Management CLI",
    category: "Python & AI",
    stack: ["Python", "File I/O", "CLI"],
    summary:
      "Menu-driven ticket sales system with seat map rendering, CRUD operations, search, reporting, and input validation.",
  },
  {
    title: "Student Data Management CLI",
    category: "Python & AI",
    stack: ["Python", "Modular Code", "Validation"],
    summary:
      "Multi-module console program handling persistent student records, NIM validation loops, and structured tables.",
  },
];

const CATEGORIES = ["All", "Web App", "Python & AI", "UI/UX"];

function ArrowUpRightIcon() {
  return (
    <svg
      width="16"
      height="16"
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
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
    </svg>
  );
}

function ParticleWave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const cols = 42;
    const rows = 14;
    const palette = [
      "rgba(244, 63, 94, 0.55)",
      "rgba(251, 113, 133, 0.45)",
      "rgba(253, 164, 175, 0.35)",
    ];

    const render = (time) => {
      const t = time * 0.0012;
      ctx.clearRect(0, 0, width, height);

      for (let r = 0; r < rows; r += 1) {
        const yBase = height * 0.25 + (r / rows) * (height * 0.72);
        const radius = 1 + (r / rows) * 1.4;
        ctx.fillStyle = palette[r % palette.length];

        for (let c = 0; c < cols; c += 1) {
          const x = (c / (cols - 1)) * width;
          const wave =
            Math.sin(c * 0.28 + t + r * 0.35) * 18 +
            Math.cos(c * 0.14 - t * 0.8 + r * 0.5) * 12;
          ctx.beginPath();
          ctx.arc(x, yBase + wave, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-75"
      aria-hidden="true"
    />
  );
}

function IdCard() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 12 });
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
        className="relative overflow-hidden rounded-3xl border border-rose-300/25 bg-gradient-to-b from-[#230e18]/90 via-[#16080f]/95 to-[#0c0609]/95 p-6 shadow-2xl shadow-rose-950/60 backdrop-blur-xl transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-200">
            <SparkIcon />
            Student Dev Card
          </span>
          <span className="text-xs font-medium text-rose-200/70">TI-1A</span>
        </div>

        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-rose-300/30 bg-gradient-to-br from-rose-500 to-pink-700 font-display text-2xl font-extrabold text-white shadow-lg shadow-rose-700/40">
            AP
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Alisya Putri
            </h2>
            <p className="text-xs text-rose-200/80">
              D3 Informatics Engineering
            </p>
            <p className="text-[11px] text-rose-300/70">
              Politeknik Negeri Indramayu
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 border-t border-rose-200/15 pt-4 text-center">
          <div className="rounded-xl bg-white/5 px-2 py-2.5">
            <p className="font-display text-lg font-bold text-white">6+</p>
            <p className="text-[10px] uppercase tracking-wide text-rose-200/70">
              Projects
            </p>
          </div>
          <div className="rounded-xl bg-white/5 px-2 py-2.5">
            <p className="font-display text-lg font-bold text-white">2026</p>
            <p className="text-[10px] uppercase tracking-wide text-rose-200/70">
              Cohort
            </p>
          </div>
          <div className="rounded-xl bg-white/5 px-2 py-2.5">
            <p className="font-display text-lg font-bold text-white">AI</p>
            <p className="text-[10px] uppercase tracking-wide text-rose-200/70">
              Goal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
``
export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0c0609] text-rose-50 selection:bg-rose-500/40 selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        html { scroll-behavior: smooth; }
        body {
          background-color: #0c0609;
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
          margin: 0;
        }
        .font-display { font-family: 'Outfit', system-ui, sans-serif; }
      `}</style>

      <ParticleWave />

      <div
        className="pointer-events-none fixed -top-40 left-1/2 z-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-rose-600/20 blur-[120px]"
        aria-hidden="true"
      />

      <header className="fixed left-0 right-0 top-4 z-50 px-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-rose-200/20 bg-[#14080e]/75 px-4 py-2.5 shadow-lg shadow-black/40 backdrop-blur-md sm:px-6">
          <a
            href="#about"
            className="font-display text-sm font-bold tracking-tight text-white sm:text-base"
          >
            Alisya<span className="text-rose-400">.</span>
          </a>

          <nav className="hidden items-center gap-5 sm:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-rose-100/85 transition hover:text-rose-300 sm:text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-rose-600 to-pink-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-rose-600/30 transition hover:brightness-110 sm:text-sm"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-full border border-rose-300/25 px-3 py-1 text-xs font-medium text-rose-100 sm:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <nav className="mx-auto mt-2 flex max-w-5xl flex-col gap-2 rounded-2xl border border-rose-200/20 bg-[#14080e]/95 p-4 backdrop-blur-md sm:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-rose-100 transition hover:bg-rose-500/15"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Contact
            </a>
          </nav>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <section
          id="about"
          className="grid items-center gap-10 pb-20 md:grid-cols-12 md:gap-8 md:pb-28"
        >
          <div className="md:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-500/10 px-3.5 py-1.5 text-xs font-medium text-rose-200">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              {"Politeknik Negeri Indramayu • Informatics Engineering"}
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {"Hi, I'm "}
              <span className="bg-gradient-to-r from-rose-400 via-pink-300 to-rose-200 bg-clip-text text-transparent">
                Alisya Putri
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-rose-100/80 sm:text-base">
              First-year D3 Informatics Engineering student building web
              interfaces, Python tools, and UI/UX prototypes while aiming for a
              future career as an AI Engineer. Transitioned from a social
              sciences track at SMAN 3 Subang into software, networking, and
              creative digital projects.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/30 transition hover:brightness-110"
              >
                View Projects
                <ArrowUpRightIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/alisya-putri-05b70b319"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-rose-300/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-rose-100 backdrop-blur-sm transition hover:border-rose-300/60 hover:bg-rose-500/15"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <IdCard />
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 py-12">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
              Tech Stack
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Skills & Tools
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-rose-200/15 bg-[#16080f]/80 p-6 backdrop-blur-md transition hover:border-rose-400/40"
              >
                <h3 className="font-display text-lg font-bold text-white">
                  {group.title}
                </h3>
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

        <section id="journey" className="scroll-mt-24 py-16">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
              Background
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Journey & Credentials
            </h2>
          </div>

          <div className="space-y-4 border-l border-rose-400/25 pl-5 sm:pl-7">
            {JOURNEY.map((entry) => (
              <div
                key={`${entry.title}-${entry.org}`}
                className="relative rounded-2xl border border-rose-200/15 bg-[#16080f]/75 p-5 backdrop-blur-md transition hover:border-rose-400/35"
              >
                <span
                  className="absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-[#0c0609] bg-rose-400 sm:-left-[35px]"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold text-rose-300">
                  {entry.period}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {entry.title}
                </h3>
                <p className="text-sm font-medium text-rose-200/80">
                  {entry.org}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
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
                      ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                      : "border border-rose-300/20 bg-white/5 text-rose-100/80 hover:border-rose-300/45"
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
                className="flex flex-col justify-between rounded-3xl border border-rose-200/15 bg-gradient-to-b from-[#1e0b14]/85 to-[#12070c]/90 p-6 backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:border-rose-400/45 hover:shadow-xl hover:shadow-rose-950/50"
              >
                <div>
                  <span className="inline-block rounded-full border border-rose-300/25 bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-200">
                    {project.category}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-rose-200/10 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-medium text-rose-200/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pt-16">
          <div className="rounded-3xl border border-rose-300/25 bg-gradient-to-r from-[#260d18]/90 via-[#1b0912]/90 to-[#260d18]/90 p-8 text-center backdrop-blur-md sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
              Get In Touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {"Let's connect and build something great"}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-rose-100/80 sm:text-base">
              Open to student collaborations, UI/UX prototyping, web projects,
              and learning opportunities around software engineering and AI.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="https://www.linkedin.com/in/alisya-putri-05b70b319"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-600/35 transition hover:brightness-110"
              >
                <LinkedInIcon />
                Connect on LinkedIn
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-rose-200/10 py-6 text-center text-xs text-rose-200/60">
        {"© 2026 Alisya Putri • Built with React, Vite & Tailwind CSS"}
      </footer>
    </div>
  );
}