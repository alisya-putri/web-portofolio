import { useState, useEffect, useRef } from 'react';
import {
  Code2,
  Terminal,
  Layout,
  ArrowUpRight,
  Mail,
  FolderGit2,
  X,
  Cpu,
  Globe,
  GraduationCap,
  Users,
  RotateCw,
  Check,
  Copy,
  Languages
} from 'lucide-react';

function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/* Latar Belakang Aurora Merah Gelap, Partikel & Meteor */
function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: -9999, y: -9999 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const particleCount = Math.min(48, Math.floor(window.innerWidth / 28));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 0.6
    }));

    const createMeteor = (initial = false) => ({
      x: Math.random() * (canvas.width * 1.3),
      y: initial ? Math.random() * canvas.height : -40 - Math.random() * 180,
      length: Math.random() * 110 + 75,
      speed: Math.random() * 4.5 + 4,
      opacity: Math.random() * 0.55 + 0.25,
      width: Math.random() * 1.4 + 0.8
    });

    const meteors = Array.from({ length: 7 }, () => createMeteor(true));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244, 63, 94, 0.45)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(190, 18, 60, ${(1 - dist / 125) * 0.18})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(251, 113, 133, ${(1 - mdist / 160) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      for (let i = 0; i < meteors.length; i++) {
        const m = meteors[i];
        m.x -= m.speed;
        m.y += m.speed * 0.72;

        const tailX = m.x + m.length;
        const tailY = m.y - m.length * 0.72;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 228, 230, ${m.opacity})`);
        grad.addColorStop(0.25, `rgba(244, 63, 94, ${m.opacity * 0.75})`);
        grad.addColorStop(1, 'rgba(136, 19, 55, 0)');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.width + 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 241, 242, ${m.opacity})`;
        ctx.fill();

        if (m.x < -150 || m.y > canvas.height + 150) {
          meteors[i] = createMeteor(false);
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#090406] via-[#14060b] to-[#080305]">
      <div className="animate-drift-one absolute -top-32 left-1/4 h-[26rem] w-[26rem] rounded-full bg-red-900/25 blur-[135px]" />
      <div className="animate-drift-two absolute top-1/2 -right-24 h-[24rem] w-[24rem] rounded-full bg-rose-800/20 blur-[130px]" />
      <div className="animate-drift-one absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-red-950/45 blur-[120px]" />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

/* Kartu dengan Cahaya Merah Halus Mengikuti Kursor */
function SpotlightCard({ children, className = '', onClick }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1
    });
  };

  const handleLeave = () => {
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(225, 29, 72, 0.22), transparent 75%)`
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* Animasi Muncul Pelan Saat Di-Scroll */
function RevealOnScroll({ children, delay = 0, className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const GITHUB_PROFILE = 'https://github.com/alisya-putri';
const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/alisya-putri-05b70b319';
const EMAIL_ADDRESS = 'alisyaputrihaquent@gmail.com';

const ROLES = [
  'Informatics Student',
  'AI & Data Learner',
  'UI/UX Enthusiast',
  'Python Programmer'
];

const LANGUAGES = [
  { name: 'Bahasa Indonesia', level: 100 },
  { name: 'Bahasa Inggris', level: 75 }
];

const EDUCATION = [
  {
    institution: 'Politeknik Negeri Indramayu',
    program: 'D3 Teknik Informatika',
    period: '2026 – Sekarang',
    detail: 'Belajar pemrograman terstruktur, pengembangan web, basis data, dan rekayasa perangkat lunak.'
  },
  {
    institution: 'SMA Negeri 3 Subang',
    program: 'Jurusan IPS',
    period: 'Lulus 2026',
    detail: 'Mulai mendalami ketertarikan di bidang teknologi digital, desain visual, dan proyek coding mandiri.'
  }
];

const ORGANIZATIONS = [
  {
    name: 'Google Developer Groups on Campus IPB',
    role: 'Member',
    period: '2026 – Sekarang',
    detail: 'Ikut serta dalam sesi Study Jam dan workshop pengembangan teknologi bareng komunitas developer mahasiswa.'
  },
  {
    name: 'Google Developer Group Bogor',
    role: 'Community Member',
    period: '2026 – Sekarang',
    detail: 'Mengikuti tech workshop dan learning jam seputar ekosistem pengembangan aplikasi modern.'
  }
];

const PROJECTS = [
  {
    id: 1,
    title: 'Aplikasi Manajemen Tiket Bus CLI',
    category: 'Python • CLI App',
    filterTag: 'Python',
    year: '2026',
    description:
      'Program berbasis terminal modular buat kelola data tiket bus antarkota, mulai dari tambah, cari, ubah, hapus tiket, laporan transaksi, sampai denah kursi penumpang.',
    tech: ['Python', 'File Handling', 'Modular'],
    github: 'https://github.com/alisya-putri/aplikasi-tiket-bus-antarkota'
  },
  {
    id: 2,
    title: 'Desain UI/UX Aplikasi Kantin Kampus',
    category: 'Figma • Mobile Prototype',
    filterTag: 'UI/UX',
    year: '2026',
    description:
      'Prototipe aplikasi pemesanan makanan kantin kampus Polindra buat ngurangin antrean jam istirahat lewat alur pemesanan dan pembayaran digital.',
    tech: ['Figma', 'Wireframing', 'Prototype'],
    github: 'https://github.com/alisya-putri/uiux-kantin-kampus'
  },
  {
    id: 3,
    title: 'Deteksi Gestur Tangan Real-Time',
    category: 'Computer Vision • Python',
    filterTag: 'Python',
    year: '2026',
    description:
      'Program pengenalan gerakan tangan secara langsung lewat webcam pakai Python, OpenCV, dan MediaPipe.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    github: 'https://github.com/alisya-putri/hand-gesture-trend-blur'
  },
  {
    id: 4,
    title: 'Simulasi Pemesanan Denah Kursi',
    category: 'Python • CLI App',
    filterTag: 'Python',
    year: '2026',
    description:
      'Program berbasis terminal buat milih dan ngatur ketersediaan kursi secara interaktif dengan tampilan denah baris dan kolom.',
    tech: ['Python', 'Logic & Array', 'CLI'],
    github: 'https://github.com/alisya-putri/pemesanan-denah-kursi'
  },
  {
    id: 5,
    title: 'Kalkulator Penghitung BMI',
    category: 'Python • Terminal App',
    filterTag: 'Python',
    year: '2026',
    description:
      'Aplikasi terminal buat ngitung indeks massa tubuh berdasarkan tinggi dan berat badan lengkap sama kategori status berat badannya.',
    tech: ['Python', 'Conditional Logic', 'CLI'],
    github: 'https://github.com/alisya-putri/penghitung-BMI'
  },
  {
    id: 6,
    title: 'Personal Developer Portfolio',
    category: 'Frontend • React & Tailwind',
    filterTag: 'Web',
    year: '2026',
    description:
      'Website portofolio interaktif yang dibangun dari nol pakai React dan Tailwind CSS buat nampilin proyek, riwayat pendidikan, sama aktivitas komunitas.',
    tech: ['React', 'Tailwind CSS', 'Interactive UI'],
    github: 'https://github.com/alisya-putri/web-portofolio'
  }
];

const SKILLS = [
  {
    icon: Globe,
    title: 'Frontend Web',
    desc: 'HTML, CSS, Tailwind CSS, JavaScript, React'
  },
  {
    icon: Terminal,
    title: 'Programming',
    desc: 'Python, C++, Problem Solving & CLI Apps'
  },
  {
    icon: Layout,
    title: 'UI/UX Design',
    desc: 'Figma Wireframing, Prototyping, Responsive Grid'
  },
  {
    icon: Cpu,
    title: 'Tools & System',
    desc: 'VS Code, Git & GitHub, Linux Ubuntu'
  }
];

const FILTER_TABS = ['Semua', 'Python', 'UI/UX', 'Web'];

export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [validPhotos, setValidPhotos] = useState([]);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Deteksi otomatis 1 sampai 3 foto di folder public
  useEffect(() => {
    const candidates = ['/foto.jpg', '/foto1.jpg', '/foto2.jpg', '/foto3.jpg'];
    candidates.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setValidPhotos((prev) => (prev.includes(src) ? prev : [...prev, src]));
      };
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 16, y: x * 16 });
  };

  const resetCardMove = () => setTilt({ x: 0, y: 0 });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const filteredProjects =
    activeFilter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterTag === activeFilter);

  const currentPhoto = validPhotos.length > 0 ? validPhotos[photoIdx % validPhotos.length] : null;

  return (
    <div className="relative min-h-screen bg-[#090406] text-zinc-100 selection:bg-rose-600/35 selection:text-rose-200 font-sans">
      <style>{`
        @keyframes driftOne {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(45px, 30px) scale(1.12); }
        }
        @keyframes driftTwo {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-40px, -25px) scale(1.15); }
        }
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-drift-one {
          animation: driftOne 14s ease-in-out infinite;
        }
        .animate-drift-two {
          animation: driftTwo 18s ease-in-out infinite;
        }
        .animate-gradient-text {
          background-size: 200% auto;
          animation: gradientFlow 5s ease infinite;
        }
        .animate-float-card {
          animation: floatCard 4.5s ease-in-out infinite;
        }
      `}</style>

      {/* Garis Progres Scroll di Paling Atas */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-red-900 via-rose-500 to-amber-300 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <AnimatedBackground />

      {/* Navbar Bersih Tanpa Teks Logo */}
      <header className="fixed top-5 left-1/2 z-40 w-fit max-w-[94%] -translate-x-1/2">
        <nav className="flex items-center justify-center gap-3 sm:gap-6 rounded-full border border-rose-500/20 bg-[#14070b]/80 px-4 sm:px-6 py-2.5 backdrop-blur-md shadow-[0_8px_30px_rgba(136,19,55,0.25)]">
          <div className="flex items-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-medium text-zinc-300">
            <a href="#about" className="hover:text-rose-300 transition">About</a>
            <a href="#skills" className="hover:text-rose-300 transition">Skills</a>
            <a href="#journey" className="hover:text-rose-300 transition">Journey</a>
            <a href="#projects" className="hover:text-rose-300 transition">Projects</a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-red-800 to-rose-600 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-white shadow-[0_0_15px_rgba(225,29,72,0.4)] hover:from-red-700 hover:to-rose-500 transition"
          >
            Contact
          </a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-5 pt-32 pb-20 space-y-24">
        {/* Hero */}
        <section id="about" className="grid gap-10 md:grid-cols-12 items-center">
          <div className="md:col-span-7 space-y-5">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-white via-rose-200 to-rose-400 bg-clip-text text-transparent animate-gradient-text">
                Alisya Putri
              </span>
              <span className="block mt-2 bg-gradient-to-r from-rose-400 via-red-400 to-amber-200 bg-clip-text text-transparent animate-gradient-text min-h-[1.3em]">
                {displayText}
                <span className="animate-pulse text-rose-300">|</span>
              </span>
            </h1>

            <p className="text-zinc-300/85 text-sm sm:text-base leading-relaxed max-w-xl">
              Mahasiswa D3 Teknik Informatika di Politeknik Negeri Indramayu yang sehari-hari belajar pemrograman Python, pengembangan web, dan desain antarmuka aplikasi.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-800 via-rose-700 to-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(190,18,60,0.45)] hover:brightness-110 hover:-translate-y-0.5 transition-all"
              >
                Lihat Proyek <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-rose-500/25 bg-[#16080d]/80 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-rose-400/50 hover:bg-rose-950/40 hover:-translate-y-0.5 transition-all"
              >
                <GithubIcon className="h-4 w-4 text-rose-300" /> GitHub
              </a>
              <a
                href={LINKEDIN_PROFILE}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-rose-500/25 bg-[#16080d]/80 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-rose-400/50 hover:bg-rose-950/40 hover:-translate-y-0.5 transition-all"
              >
                <LinkedinIcon className="h-4 w-4 text-rose-300" /> LinkedIn
              </a>
            </div>
          </div>

          {/* Kartu ID Tanpa Tali dengan Foto Besar & Pinggiran Pas */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="animate-float-card flex flex-col items-center">
              <div
                onMouseMove={handleCardMove}
                onMouseLeave={resetCardMove}
                onClick={() => setIsCardFlipped((prev) => !prev)}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
                }}
                className="group relative w-[276px] rounded-[26px] border border-rose-500/35 bg-gradient-to-b from-[#260c15]/95 via-[#15060b]/95 to-[#0b0306] backdrop-blur-md p-4 shadow-[0_24px_60px_rgba(136,19,55,0.4)] transition-transform duration-150 ease-out cursor-pointer overflow-hidden"
              >
                <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-rose-500/20 blur-2xl group-hover:bg-rose-400/30 transition" />

                {!isCardFlipped ? (
                  <>
                    {/* Foto Besar Proporsional dengan Pinggiran Pas */}
                    <div className="relative w-full h-60 rounded-2xl overflow-hidden border border-rose-400/35 bg-[#120509] shadow-lg">
                      {currentPhoto ? (
                        <img
                          src={currentPhoto}
                          alt="Alisya Putri"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-tr from-red-950 via-rose-800 to-rose-600 text-white">
                          <span className="text-5xl font-extrabold tracking-tight">AP</span>
                          <span className="mt-2 text-[11px] text-rose-200/80">Informatics • 2026</span>
                        </div>
                      )}

                      <div className="absolute top-2.5 left-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[10px] font-medium text-rose-200">
                        ID • 2026
                      </div>

                      <div className="absolute top-2.5 right-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 p-1.5 text-rose-200">
                        <RotateCw className="h-3 w-3" />
                      </div>

                      {validPhotos.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPhotoIdx((prev) => (prev + 1) % validPhotos.length);
                          }}
                          className="absolute bottom-2.5 right-2.5 rounded-full border border-rose-400/40 bg-black/70 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-medium text-rose-200 hover:bg-rose-600 hover:text-white transition"
                        >
                          Foto {(photoIdx % validPhotos.length) + 1}/{validPhotos.length}
                        </button>
                      )}
                    </div>

                    {/* Nama & Jurusan di Bawah Foto */}
                    <div className="mt-3.5 text-center space-y-0.5">
                      <h2 className="text-lg font-bold tracking-tight text-white">Alisya Putri</h2>
                      <p className="text-xs text-rose-300 font-medium">D3 Teknik Informatika</p>
                    </div>

                    {/* Footer ID Card */}
                    <div className="mt-3.5 border-t border-rose-500/20 pt-2.5 flex items-center justify-between text-[11px] text-zinc-400">
                      <span className="font-medium text-zinc-300">POLINDRA</span>
                      <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                        TI-1A
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Sisi Belakang Kartu */}
                    <div className="h-60 rounded-2xl border border-rose-500/20 bg-[#0d0407]/90 p-4 flex flex-col justify-between text-left">
                      <div className="flex items-center justify-between text-[11px] text-rose-300">
                        <span className="font-semibold">STUDENT CARD</span>
                        <RotateCw className="h-3.5 w-3.5" />
                      </div>

                      <div className="space-y-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-rose-400">Kampus</p>
                          <p className="text-xs font-semibold text-white">Politeknik Negeri Indramayu</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-rose-400">Fokus Belajar</p>
                          <p className="text-xs text-zinc-300">Python, Frontend Web, UI/UX Figma</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-rose-400">Asal</p>
                          <p className="text-xs text-zinc-300">Subang, Jawa Barat</p>
                        </div>
                      </div>

                      <p className="text-[10px] text-zinc-500">Klik kartu buat balik ke depan</p>
                    </div>

                    <div className="mt-3.5 text-center space-y-0.5">
                      <h2 className="text-lg font-bold tracking-tight text-white">Alisya Putri</h2>
                      <p className="text-xs text-rose-300 font-medium">@alisya-putri</p>
                    </div>

                    <div className="mt-3.5 border-t border-rose-500/20 pt-2.5 flex items-center justify-between text-[11px] text-zinc-400">
                      <span className="font-medium text-zinc-300">2026</span>
                      <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                        ACTIVE
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Languages */}
        <section id="skills" className="space-y-6">
          <RevealOnScroll>
            <h2 className="text-2xl font-bold text-white">Tech Stack & Skills</h2>
            <p className="text-sm text-zinc-400">Tools dan bahasa pemrograman yang saya gunakan untuk mengerjakan proyek.</p>
          </RevealOnScroll>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <RevealOnScroll key={idx} delay={idx * 110}>
                  <SpotlightCard className="group h-full rounded-2xl border border-rose-500/15 bg-gradient-to-b from-[#1a090f]/80 to-[#0e0508]/90 backdrop-blur-sm p-5 hover:border-rose-500/45 hover:-translate-y-1 transition-all duration-300">
                    <div className="mb-3 inline-flex rounded-xl bg-rose-500/15 p-2.5 text-rose-400 group-hover:scale-110 group-hover:bg-rose-500/25 transition">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                  </SpotlightCard>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Bar Kemampuan Bahasa */}
          <RevealOnScroll delay={220}>
            <SpotlightCard className="rounded-2xl border border-rose-500/15 bg-gradient-to-b from-[#1a090f]/80 to-[#0e0508]/90 backdrop-blur-sm p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="rounded-lg bg-emerald-500/20 p-2 text-emerald-400">
                  <Languages className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-white text-sm sm:text-base">Languages</h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {LANGUAGES.map((lang, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium text-zinc-200">
                      {lang.name}
                    </div>
                    <div className="h-3.5 w-full rounded-full bg-white/15 border border-white/20 p-0.5 overflow-hidden shadow-inner">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-400 to-lime-300 shadow-[0_0_14px_rgba(52,211,153,0.55)] transition-all duration-1000"
                        style={{ width: `${lang.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </RevealOnScroll>
        </section>

        {/* Education & Organizations */}
        <section id="journey" className="space-y-6">
          <RevealOnScroll>
            <h2 className="text-2xl font-bold text-white">Education & Organizations</h2>
            <p className="text-sm text-zinc-400">Riwayat pendidikan dan komunitas teknologi yang saya ikuti saat ini.</p>
          </RevealOnScroll>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Kotak Riwayat Pendidikan */}
            <RevealOnScroll delay={100}>
              <SpotlightCard className="h-full rounded-3xl border border-rose-500/15 bg-gradient-to-b from-[#1a090f]/80 to-[#0e0508]/90 backdrop-blur-sm p-6 space-y-5 hover:border-rose-500/40 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-rose-500/15 p-2.5 text-rose-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Riwayat Pendidikan</h3>
                </div>

                <div className="space-y-4">
                  {EDUCATION.map((edu, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-rose-500/10 bg-[#0b0407]/80 p-4 space-y-1.5 hover:border-rose-500/30 transition"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-semibold text-white text-sm">{edu.institution}</h4>
                        <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-medium text-rose-300">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-rose-400">{edu.program}</p>
                      <p className="text-xs text-zinc-400 leading-relaxed">{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>

            {/* Kotak Organisasi & Komunitas */}
            <RevealOnScroll delay={240}>
              <SpotlightCard className="h-full rounded-3xl border border-rose-500/15 bg-gradient-to-b from-[#1a090f]/80 to-[#0e0508]/90 backdrop-blur-sm p-6 space-y-5 hover:border-rose-500/40 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-red-500/15 p-2.5 text-red-400">
                    <Users className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Organisasi & Komunitas</h3>
                </div>

                <div className="space-y-4">
                  {ORGANIZATIONS.map((org, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-rose-500/10 bg-[#0b0407]/80 p-4 space-y-1.5 hover:border-rose-500/30 transition"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-semibold text-white text-sm">{org.name}</h4>
                        <span className="rounded-full bg-red-500/15 px-2.5 py-0.5 text-[11px] font-medium text-red-300">
                          {org.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-rose-400">{org.role}</p>
                      <p className="text-xs text-zinc-400 leading-relaxed">{org.detail}</p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Featured Projects</h2>
                <p className="text-sm text-zinc-400">Pilih kategori atau klik kartu proyek buat lihat detailnya.</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      activeFilter === tab
                        ? 'bg-gradient-to-r from-red-800 to-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.4)]'
                        : 'border border-rose-500/20 bg-[#14070b]/80 text-zinc-300 hover:border-rose-400/40 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <RevealOnScroll key={project.id} delay={idx * 90}>
                <SpotlightCard
                  onClick={() => setSelectedProject(project)}
                  className="group h-full cursor-pointer rounded-2xl border border-rose-500/15 bg-gradient-to-b from-[#1a090f]/80 to-[#0e0508]/90 backdrop-blur-sm p-6 hover:border-rose-500/45 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-rose-400 font-medium">
                      <FolderGit2 className="h-4 w-4" /> {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-rose-200 transition flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-rose-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-zinc-400 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="rounded-lg border border-rose-500/15 bg-rose-950/30 px-2.5 py-1 text-[11px] text-rose-200/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* Contact / Tautan Akun */}
        <RevealOnScroll>
          <section id="contact">
            <SpotlightCard className="rounded-3xl border border-rose-500/20 bg-gradient-to-br from-[#1f0a11]/90 via-[#12060a]/95 to-[#0b0306] backdrop-blur-sm p-8 text-center space-y-5">
              <div className="mx-auto inline-flex rounded-2xl bg-rose-500/15 p-3 text-rose-400">
                <Code2 className="h-6 w-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Get in Touch</h2>
              <p className="mx-auto max-w-md text-sm text-zinc-300/80">
                Ayo terhubung denganku di sosial media.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-800 to-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:brightness-110 hover:-translate-y-0.5 transition-all"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-500/25 bg-[#0c0407] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-rose-400/50 hover:-translate-y-0.5 transition-all"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" /> Email Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-rose-300" /> Salin Email
                    </>
                  )}
                </button>
                <a
                  href={GITHUB_PROFILE}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-500/25 bg-[#0c0407] px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-rose-400/50 hover:-translate-y-0.5 transition-all"
                >
                  <GithubIcon className="h-4 w-4 text-rose-300" /> GitHub
                </a>
                <a
                  href={LINKEDIN_PROFILE}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-500/25 bg-[#0c0407] px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-rose-400/50 hover:-translate-y-0.5 transition-all"
                >
                  <LinkedinIcon className="h-4 w-4 text-rose-300" /> LinkedIn
                </a>
              </div>
            </SpotlightCard>
          </section>
        </RevealOnScroll>
      </main>

      {/* Modal Detail Proyek */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-rose-500/25 bg-gradient-to-b from-[#1e0910] to-[#0f0408] p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-rose-400">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 className="mt-1 text-xl font-bold text-white">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-full border border-rose-500/20 p-2 text-zinc-400 hover:bg-rose-500/15 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((t, i) => (
                <span
                  key={i}
                  className="rounded-lg bg-rose-500/15 border border-rose-500/30 px-3 py-1 text-xs text-rose-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-800 to-rose-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition"
              >
                <GithubIcon className="h-4 w-4" /> Buka Repositori
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}