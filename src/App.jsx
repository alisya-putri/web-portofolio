import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Terminal,
  Palette,
  Wrench,
  GraduationCap,
  Users,
  Sparkles,
  MapPin,
  Copy,
  Check,
  Camera,
} from 'lucide-react';

// ==========================================
// 1. DATA PORTOFOLIO (BISA DIEDIT DI SINI)
// ==========================================
const ROLES = [
  'Informatics Student',
  'AI & Data Learner',
  'UI/UX Enthusiast',
  'Python Programmer',
];

const SKILLS = [
  {
    title: 'Frontend Web',
    icon: Code2,
    items: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React'],
    desc: 'Membangun tampilan web responsif dan interaktif.',
  },
  {
    title: 'Programming',
    icon: Terminal,
    items: ['Python', 'C++', 'CLI App', 'Problem Solving'],
    desc: 'Logika pemrograman, struktur data, dan aplikasi berbasis terminal.',
  },
  {
    title: 'UI/UX Design',
    icon: Palette,
    items: ['Figma', 'Wireframing', 'Mobile Prototyping'],
    desc: 'Merancang alur pengguna dan prototipe antarmuka aplikasi.',
  },
  {
    title: 'Tools & System',
    icon: Wrench,
    items: ['VS Code', 'Git & GitHub', 'Ubuntu Linux', 'Vercel'],
    desc: 'Version control, lingkungan kerja Linux, dan deployment web.',
  },
];

const LANGUAGES = [
  { name: 'Bahasa Indonesia', level: 'Native / Fasih', percent: 100 },
  { name: 'Bahasa Inggris', level: 'Intermediate', percent: 75 },
];

const EDUCATION = [
  {
    school: 'Politeknik Negeri Indramayu (Polindra)',
    major: 'D3 Teknik Informatika • Kelas TI-1A',
    period: '2026 — Sekarang',
    detail: 'Fokus pada dasar pemrograman, algoritma, pengembangan web, dan rekayasa perangkat lunak.',
  },
  {
    school: 'SMAN 3 Subang',
    major: 'Pendidikan Menengah Atas',
    period: 'Lulus 2026',
    detail: 'Aktif mengembangkan minat di bidang teknologi, literasi bahasa Inggris, dan desain digital.',
  },
];

const ORGANIZATIONS = [
  {
    name: 'Google Developer Groups (GDGoC & GDG Bogor)',
    role: 'Community Member & Study Jam Participant',
    period: '2026 — Sekarang',
    detail: 'Mengikuti sesi belajar teknologi, cloud, dan pengembangan AI bersama komunitas developer.',
  },
  {
    name: 'Dicoding IDCamp & Google Skills Arcade',
    role: 'AI & Python Learning Path',
    period: '2026 — Sekarang',
    detail: 'Menyelesaikan modul pemrograman Python, dasar Artificial Intelligence, dan studi kasus praktis.',
  },
];

const PROJECTS = [
  {
    title: 'aplikasi-tiket-bus-antarkota',
    category: 'Python',
    badge: 'Python • CLI App',
    description:
      'Aplikasi pemesanan tiket bus antarkota berbasis terminal dengan fitur cek jadwal, pemilihan kursi, validasi data, serta penyimpanan file otomatis.',
    tech: ['Python', 'File I/O', 'CLI'],
    github: 'https://github.com/alisya-putri/aplikasi-tiket-bus-antarkota',
  },
  {
    title: 'uiux-kantin-kampus',
    category: 'UI/UX',
    badge: 'Figma • Mobile Prototype',
    description:
      'Desain prototipe aplikasi mobile "Kantin Kampus Polindra" untuk memudahkan mahasiswa memesan makanan dan minuman tanpa antre lama.',
    tech: ['Figma', 'UI/UX', 'Prototyping'],
    github: 'https://github.com/alisya-putri/uiux-kantin-kampus',
  },
  {
    title: 'hand-gesture-trend-blur',
    category: 'Python',
    badge: 'Computer Vision • Python',
    description:
      'Aplikasi pengenalan gestur tangan real-time melalui webcam menggunakan OpenCV dan MediaPipe dengan efek visual interaktif.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    github: 'https://github.com/alisya-putri/hand-gesture-trend-blur',
  },
  {
    title: 'pemesanan-denah-kursi',
    category: 'Python',
    badge: 'Python • CLI App',
    description:
      'Simulasi sistem reservasi dan visualisasi denah kursi secara interaktif di terminal menggunakan struktur data matriks.',
    tech: ['Python', 'Algoritma', 'CLI'],
    github: 'https://github.com/alisya-putri/pemesanan-denah-kursi',
  },
  {
    title: 'penghitung-BMI',
    category: 'Python',
    badge: 'Python • Terminal App',
    description:
      'Program kalkulator Indeks Massa Tubuh (BMI) berbasis terminal untuk menghitung kategori kesehatan berdasarkan tinggi dan berat badan.',
    tech: ['Python', 'Logic'],
    github: 'https://github.com/alisya-putri/penghitung-BMI',
  },
  {
    title: 'web-portofolio',
    category: 'Web',
    badge: 'Frontend • React & Tailwind',
    description:
      'Website portofolio personal interaktif bergaya Dark Rose dengan latar gelombang partikel, kartu ID 3D, dan filter proyek.',
    tech: ['React', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/alisya-putri/web-portofolio',
  },
];

// ==========================================
// 2. LATAR GELOMBANG PARTIKEL DARK ROSE
// ==========================================
function ParticleWaveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Palet warna gelap rose
    const rosePalette = [
      { r: 159, g: 18, b: 57 },   // #9f1239 - deep rose
      { r: 225, g: 29, b: 72 },   // #e11d48 - rose utama
      { r: 244, g: 63, b: 94 },   // #f43f5e - vibrant rose
      { r: 251, g: 113, b: 133 }, // #fb7185 - bright rose
      { r: 253, g: 164, b: 175 }, // #fda4af - soft rose highlight
    ];

    const particleCount = 1100;
    const particles = Array.from({ length: particleCount }, () => {
      const spreadRaw = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
      const color = rosePalette[Math.floor(Math.random() * rosePalette.length)];

      return {
        u: Math.random(),
        v: spreadRaw * 2,
        speed: 0.00045 + Math.random() * 0.00055,
        size: 0.7 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        twistFactor: 0.6 + Math.random() * 0.8,
        color,
        baseAlpha: 0.25 + Math.random() * 0.65,
      };
    });

    let time = 0;

    const render = () => {
      time += 0.012;

      ctx.fillStyle = '#090306';
      ctx.fillRect(0, 0, width, height);

      // Cahaya ambient rose halus di belakang gelombang
      const ambientGlow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.68,
        20,
        width * 0.72,
        height * 0.68,
        width * 0.55
      );
      ambientGlow.addColorStop(0, 'rgba(225, 29, 72, 0.11)');
      ambientGlow.addColorStop(0.5, 'rgba(136, 19, 55, 0.05)');
      ambientGlow.addColorStop(1, 'rgba(9, 3, 6, 0)');
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gerak maju terus dari kiri ke kanan
        p.u += p.speed;
        if (p.u > 1.05) {
          p.u = -0.05;
        }

        const x = p.u * width;

        // Kurva gelombang menyapu dari kiri bawah ke kanan tengah
        const baseCurveY =
          height * (0.86 - Math.pow(Math.max(0, p.u), 1.35) * 0.36) +
          Math.sin(p.u * Math.PI * 2.2 - time * 0.8) * 28;

        const ribbonThickness = 48 + p.u * 75;
        const waveOffset =
          p.v * ribbonThickness * Math.cos(p.u * 4.5 - time * p.twistFactor + p.phase * 0.25) +
          Math.sin(p.u * 6 + time + p.phase) * 14 * Math.abs(p.v);

        const y = baseCurveY + waveOffset;

        const coreFocus = Math.max(0, 1 - Math.abs(p.v) * 1.15);
        const twinkle = 0.75 + 0.25 * Math.sin(time * 2.5 + p.phase);
        const alpha = p.baseAlpha * (0.35 + coreFocus * 0.85) * twinkle;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

// ==========================================
// 3. KARTU ID INTERAKTIF (TANPA TALI)
// ==========================================
function InteractiveIdCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [availablePhotos, setAvailablePhotos] = useState([]);
  const [photoIndex, setPhotoIndex] = useState(0);

  // Otomatis deteksi foto di folder public (foto.jpg, foto1.jpg, foto2.jpg, foto3.jpg)
  useEffect(() => {
    const candidates = ['/foto1.jpg', '/foto2.jpg', '/foto3.jpg', '/foto.jpg'];
    Promise.all(
      candidates.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(src);
            img.onerror = () => resolve(null);
            img.src = src;
          })
      )
    ).then((results) => {
      const valid = results.filter(Boolean);
      setAvailablePhotos(valid);
    });
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 14, y: x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const nextPhoto = () => {
    if (availablePhotos.length > 1) {
      setPhotoIndex((prev) => (prev + 1) % availablePhotos.length);
    }
  };

  return (
    <div
      className="flex justify-center lg:justify-end"
      style={{ perspective: '1000px' }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.5s ease' : 'transform 0.08s ease-out',
        }}
        className="relative w-full max-w-[310px] rounded-3xl border border-rose-500/30 bg-gradient-to-b from-[#1c0911]/95 via-[#12050a]/95 to-[#0b0306]/95 p-4 shadow-[0_0_50px_-12px_rgba(225,29,72,0.45)] backdrop-blur-md"
      >
        {/* Header Kartu ID */}
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full border border-rose-500/30 bg-rose-500/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-rose-300">
            TI - 1A
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-zinc-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Active Student
          </span>
        </div>

        {/* Bingkai Foto Portrait Proporsional */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-rose-500/20 bg-gradient-to-br from-[#290b16] to-[#110408]">
          {availablePhotos.length > 0 ? (
            <>
              <img
                src={availablePhotos[photoIndex]}
                alt="Alisya Putri"
                className="h-full w-full object-cover object-top"
              />
              {availablePhotos.length > 1 && (
                <button
                  type="button"
                  onClick={nextPhoto}
                  className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition hover:bg-rose-600"
                >
                  <Camera className="h-3 w-3" />
                  Foto {photoIndex + 1}/{availablePhotos.length}
                </button>
              )}
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/15 text-3xl font-extrabold tracking-tight text-rose-300">
                AP
              </div>
              <p className="text-xs font-medium tracking-widest uppercase text-rose-300/80">
                Informatics • 2026
              </p>
            </div>
          )}
        </div>

        {/* Identitas Bawah Kartu ID */}
        <div className="mt-4 space-y-1 text-center">
          <h3 className="text-lg font-bold tracking-tight text-white">
            Alisya Putri
          </h3>
          <p className="text-xs font-medium text-rose-300/90">
            D3 Teknik Informatika
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-rose-500/15 pt-3 text-[11px] font-medium text-zinc-400">
          <span>POLINDRA</span>
          <span className="text-rose-400">2026</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. HALAMAN UTAMA APLIKASI
// ==========================================
export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [copied, setCopied] = useState(false);

  // Efek mengetik (Typewriter) untuk role
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole.length < currentRole.length) {
        setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
      } else if (!isDeleting && displayedRole.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayedRole.length > 0) {
        setDisplayedRole(currentRole.slice(0, displayedRole.length - 1));
      } else if (isDeleting && displayedRole.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('alisyaputrihaquent@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#090306] text-zinc-100 selection:bg-rose-500 selection:text-white">
      {/* Background Gelombang Partikel Dark Rose */}
      <ParticleWaveBackground />

      {/* Konten Utama di Atas Background */}
      <div className="relative z-10">
        {/* NAVBAR */}
        <header className="sticky top-0 z-30 border-b border-rose-500/10 bg-[#090306]/75 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <a
              href="#about"
              className="text-base font-bold tracking-tight text-white"
            >
              Alisya<span className="text-rose-500">.</span>
            </a>

            <nav className="hidden items-center gap-7 text-sm text-zinc-300 sm:flex">
              <a href="#about" className="transition hover:text-rose-400">
                About
              </a>
              <a href="#skills" className="transition hover:text-rose-400">
                Skills
              </a>
              <a href="#journey" className="transition hover:text-rose-400">
                Journey
              </a>
              <a href="#projects" className="transition hover:text-rose-400">
                Projects
              </a>
            </nav>

            <a
              href="#contact"
              className="rounded-full bg-rose-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-rose-600/25 transition hover:bg-rose-500"
            >
              Contact
            </a>
          </div>
        </header>

        {/* MAIN CONTAINER */}
        <main className="mx-auto max-w-5xl space-y-24 px-6 py-14 sm:py-20">
          {/* HERO SECTION */}
          <section
            id="about"
            className="grid items-center gap-12 lg:grid-cols-12"
          >
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/10 px-3.5 py-1 text-xs font-medium text-rose-300">
                <Sparkles className="h-3.5 w-3.5" />
                Open to Learn & Collaborate
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  Hi, I&apos;m Alisya Putri
                </h1>
                <div className="h-10 text-2xl font-bold text-rose-400 sm:text-3xl">
                  <span>{displayedRole}</span>
                  <span className="ml-0.5 inline-block h-7 w-0.5 animate-pulse bg-rose-400 align-middle" />
                </div>
              </div>

              <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Mahasiswa D3 Teknik Informatika di Politeknik Negeri Indramayu
                yang sehari-hari belajar pemrograman Python, pengembangan web,
                dan desain antarmuka aplikasi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/30 transition hover:bg-rose-500"
                >
                  Lihat Proyek
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="https://github.com/alisya-putri"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-[#15070d]/80 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-rose-400 hover:text-white"
                >
                  <Github className="h-4 w-4 text-rose-400" />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/alisya-putri-05b70b319"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-[#15070d]/80 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-rose-400 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-rose-400" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <InteractiveIdCard />
            </div>
          </section>

          {/* TECH STACK & SKILLS + LANGUAGE BARS */}
          <section id="skills" className="space-y-8">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-bold text-white">
                Tech Stack & Skills
              </h2>
              <p className="text-sm text-zinc-400">
                Tools dan bahasa pemrograman yang kupakai ngerjain proyek.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILLS.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.title}
                    className="rounded-3xl border border-rose-500/15 bg-gradient-to-b from-[#1a0810]/85 to-[#0d0408]/85 p-5 backdrop-blur-sm transition hover:border-rose-500/40"
                  >
                    <div className="mb-3 inline-flex rounded-xl bg-rose-500/15 p-2.5 text-rose-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {skill.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {skill.desc}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-rose-500/20 bg-rose-950/30 px-2.5 py-1 text-[11px] font-medium text-rose-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bar Kemampuan Bahasa (Hijau) */}
            <div className="rounded-3xl border border-rose-500/15 bg-[#13050b]/85 p-6 backdrop-blur-sm">
              <h3 className="mb-4 text-base font-bold text-white">
                Kemampuan Bahasa
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name} className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-zinc-200">
                        {lang.name}
                      </span>
                      <span className="font-medium text-emerald-400">
                        {lang.level} ({lang.percent}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800/90">
                      <div
                        style={{ width: `${lang.percent}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* EDUCATION & ORGANIZATIONS */}
          <section id="journey" className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-bold text-white">
                Education & Organizations
              </h2>
              <p className="text-sm text-zinc-400">
                Riwayat pendidikan dan komunitas teknologi yang saya ikuti saat
                ini.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Kartu Pendidikan */}
              <div className="h-full rounded-3xl border border-rose-500/15 bg-gradient-to-b from-[#1a090f]/85 to-[#0d0408]/85 p-6 backdrop-blur-sm">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-rose-500/15 p-2.5 text-rose-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Riwayat Pendidikan
                  </h3>
                </div>

                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.school}
                      className="space-y-1.5 rounded-2xl border border-rose-500/10 bg-[#0b0407]/80 p-4 transition hover:border-rose-500/30"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-white">
                          {edu.school}
                        </h4>
                        <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-medium text-rose-300">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-rose-300/90">
                        {edu.major}
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-400">
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kartu Organisasi & Komunitas */}
              <div className="h-full rounded-3xl border border-rose-500/15 bg-gradient-to-b from-[#1a090f]/85 to-[#0d0408]/85 p-6 backdrop-blur-sm">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-rose-500/15 p-2.5 text-rose-400">
                    <Users className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Organisasi & Komunitas
                  </h3>
                </div>

                <div className="space-y-4">
                  {ORGANIZATIONS.map((org) => (
                    <div
                      key={org.name}
                      className="space-y-1.5 rounded-2xl border border-rose-500/10 bg-[#0b0407]/80 p-4 transition hover:border-rose-500/30"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-white">
                          {org.name}
                        </h4>
                        <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-medium text-rose-300">
                          {org.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-rose-300/90">
                        {org.role}
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-400">
                        {org.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* FEATURED PROJECTS */}
          <section id="projects" className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold text-white">
                  Featured Projects
                </h2>
                <p className="text-sm text-zinc-400">
                  Kumpulan proyek pemrograman, UI/UX, dan web yang pernah
                  kubangun.
                </p>
              </div>

              {/* Filter Kategori Proyek */}
              <div className="flex flex-wrap gap-2">
                {['All', 'Python', 'Web', 'UI/UX'].map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      activeFilter === category
                        ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                        : 'border border-rose-500/20 bg-[#14060c]/80 text-zinc-300 hover:border-rose-400/50 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <a
                  key={project.title}
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-3xl border border-rose-500/15 bg-gradient-to-b from-[#1a0810]/85 to-[#0c0307]/90 p-5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-rose-500/45"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-[11px] font-medium text-rose-300">
                        {project.badge}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose-400" />
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-rose-300">
                      {project.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-rose-500/10 pt-3">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact">
            <div className="rounded-3xl border border-rose-500/20 bg-gradient-to-br from-[#1f0a13]/90 via-[#13050b]/90 to-[#0b0306]/90 p-8 text-center backdrop-blur-md sm:p-10">
              <div className="mx-auto max-w-xl space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-300">
                  <MapPin className="h-3.5 w-3.5" />
                  Indramayu / Subang, Indonesia
                </span>

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Let&apos;s Connect!
                </h2>

                <p className="text-sm leading-relaxed text-zinc-300">
                  Tertarik diskusi soal proyek pemrograman, UI/UX, atau
                  kolaborasi belajar bareng? Jangan ragu buat hubungi saya.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href="mailto:alisyaputrihaquent@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/30 transition hover:bg-rose-500"
                  >
                    <Mail className="h-4 w-4" />
                    alisyaputrihaquent@gmail.com
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-[#15070d] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-rose-400 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-rose-400" />
                        Salin Email
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-rose-500/10 py-6 text-center text-xs text-zinc-500">
          © 2026 Alisya Putri • Built with React, Tailwind CSS & Vercel
        </footer>
      </div>
    </div>
  );
}