/* eslint-disable */
import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroPortrait from "@/assets/photo.webp";
import {
  FEATURED,
  EXPERIENCE,
  STATS,
  MARQUEE,
  TESTIMONIALS,
  PROJECT_BG,
  type Project,
} from "@/lib/portfolio-data";

// ───────────────────────────────────────────── HOOKS / HELPERS
function useCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 28, stiffness: 280, mass: 0.4 });
  const sy = useSpring(y, { damping: 28, stiffness: 280, mass: 0.4 });
  const [hoverText, setHoverText] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setIsFinePointer(fine);
    if (!fine) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHoverText(!!t?.closest("h1, h2, h3, h4, h5, h6, a, button, [data-cursor='hover']"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return { sx, sy, hoverText, isFinePointer };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  return (
    <motion.div
      ref={ref}
      initial={{ y: 24, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function MagneticButton({
  children,
  variant = "lime",
  href,
  to,
}: {
  children: React.ReactNode;
  variant?: "lime" | "ghost";
  href?: string;
  to?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setPos({ x: Math.max(-8, Math.min(8, dx * 0.3)), y: Math.max(-8, Math.min(8, dy * 0.3)) });
  };
  const cls =
    variant === "lime"
      ? "bg-[#CDEA68] text-black border-[#CDEA68]"
      : "bg-transparent text-white border-white/40 hover:border-white";
  const className = `inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] transition-colors ${cls}`;
  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.3 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

function TimelineItem({ e }: { e: (typeof EXPERIENCE)[number] }) {
  const itemRef = useRef<HTMLDivElement>(null);
  const inView = useInView(itemRef, { once: true, margin: "-30%" });
  return (
    <div ref={itemRef} className="relative pb-16 last:pb-0">
      <motion.span
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="absolute -left-[26px] top-2 grid h-4 w-4 place-items-center rounded-full bg-[#CDEA68] md:-left-[34px]"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CDEA68] opacity-50" />
      </motion.span>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-4 md:grid-cols-12"
      >
        <div className="label md:col-span-3">{e.period}</div>
        <div className="md:col-span-6">
          <div className="text-2xl font-medium md:text-3xl">
            {e.role} <span className="text-white/50">@ {e.company}</span>
          </div>
          <div className="mt-2 text-sm text-white/60">{e.desc}</div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {e.highlights.map((h, hi) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + hi * 0.08 }}
                className="rounded-full border border-[#2A2A2A] px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-white/70"
              >
                {h}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="label md:col-span-3 md:text-right">{e.location}</div>
      </motion.div>
    </div>
  );
}

// ───────────────────────────────────────────── COMPONENT
export default function Portfolio() {
  const { sx, sy, hoverText, isFinePointer } = useCursor();
  const [hoverBtn, setHoverBtn] = useState(false);
  const hover = hoverBtn || hoverText;
  const setHover = setHoverBtn;
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const [openProj, setOpenProj] = useState<Project | null>(null);

  // Preloader counter
  useEffect(() => {
    const start = performance.now();
    const dur = 700;
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setLoading(false), 150);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll progress
  const { scrollYProgress } = useScroll();
  const progressX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Hero parallax
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroP, [0, 1], [0, 200]);
  const heroImgY = useTransform(heroP, [0, 1], [0, -120]);

  // Horizontal scroll featured
  const horizRef = useRef<HTMLElement>(null);
  const { scrollYProgress: hp } = useScroll({
    target: horizRef,
    offset: ["start end", "end start"],
  });
  const horizX = useTransform(hp, [0, 1], ["10%", "-65%"]);

  // Experience timeline progress
  const expRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: expP } = useScroll({ target: expRef, offset: ["start 80%", "end 30%"] });
  const lineH = useTransform(expP, [0, 1], ["0%", "100%"]);

  return (
    <div className="ochi-root bg-[#0F0F0F] text-white">
      {/* Fonts + global CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&display=swap');
        .ochi-root, .ochi-root * { font-family: 'DM Sans', sans-serif; }
        @media (pointer: fine) { .ochi-root, .ochi-root * { cursor: none; } }
        .ochi-root { font-weight: 300; }
        html { scroll-behavior: smooth; }
        body { background: #0F0F0F; }
        .label { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #888; font-weight: 400; }
        .pad { padding-left: 5vw; padding-right: 5vw; }
        .hr { height: 1px; background: #2A2A2A; width: 100%; }
        .pill { display:inline-flex; align-items:center; gap:8px; border:1px solid #CDEA68; color:#CDEA68; padding:4px 12px; border-radius:9999px; font-size:11px; letter-spacing:0.15em; text-transform:uppercase; }
        .marquee-track { display:flex; gap:60px; animation: marquee 20s linear infinite; white-space:nowrap; will-change: transform; }
        .marquee:hover .marquee-track { animation-play-state: paused; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .grain { position:absolute; inset:0; pointer-events:none; opacity:0.06; background-image: radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px); background-size: 3px 3px; }
        @keyframes spinSlow { to { transform: rotate(360deg); } }
        .rotate-text { animation: spinSlow 18s linear infinite; }
      `}</style>

      {/* Custom cursor — desktop fine pointer only */}
      {isFinePointer && (
        <>
          <motion.div
            style={{ translateX: sx, translateY: sy, mixBlendMode: "difference" }}
            animate={{ width: hover ? 40 : 8, height: hover ? 40 : 8, backgroundColor: "#FFFFFF" }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="pointer-events-none fixed left-0 top-0 z-[300] -translate-x-1/2 -translate-y-1/2 rounded-full"
          />
          <motion.div
            style={{ translateX: sx, translateY: sy, mixBlendMode: "difference" }}
            animate={{
              width: 36,
              height: 36,
              borderColor: "#FFFFFF",
              opacity: hover ? 0 : 0.7,
              scale: hover ? 0.4 : 1,
            }}
            transition={{ type: "spring", stiffness: 180, damping: 20, mass: 0.6 }}
            className="pointer-events-none fixed left-0 top-0 z-[300] -translate-x-1/2 -translate-y-1/2 rounded-full border"
          />
        </>
      )}

      {/* Scroll progress */}
      <motion.div
        style={{ width: progressX }}
        className="fixed left-0 top-0 z-[90] h-[2px] bg-[#CDEA68]"
      />

      {/* Preloader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black md:items-end md:justify-end md:p-[5vw]"
          >
            <div className="text-[40vw] font-bold leading-none tracking-tighter md:text-[20vw]">{count}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAV */}
      <nav
        className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-[5vw] py-5 transition-all duration-300 ${
          navSolid ? "bg-[rgba(15,15,15,0.85)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="label">©2026</div>
        <div className="hidden items-center gap-7 md:flex">
          <Link
            to="/"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            About
          </Link>
          <Link
            to="/projects"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            Projects
          </Link>
          <a
            href="#services"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            Services
          </a>
          <Link
            to="/blog"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            Blog
          </Link>
          <a
            href="#contact"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            Contact
          </a>
        </div>
        <div
          className="flex items-center gap-4"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <span className="hidden items-center gap-2 rounded-full bg-[#CDEA68] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-black md:inline-flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-black" />
            </span>
            Available for work
          </span>
        </div>
      </nav>

      {/* HERO with right image */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen flex-col justify-center overflow-hidden pad pt-32"
      >
        <div className="grain" />
        <div className="grid items-center gap-10 md:grid-cols-12">
          <motion.div style={{ y: heroY }} className="md:col-span-8">
            <div className="label mb-8">Sattva Doshi · Full-Stack & AI Automation Developer · Mumbai</div>
            <h1
              className="space-y-[-1vw] font-bold leading-[0.95] tracking-tighter"
              style={{ fontSize: "clamp(48px, 8vw, 120px)" }}
            >
              {["BUILDING", "DIGITAL", "FUTURES."].map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: 200, opacity: 0 }}
                    animate={!loading ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 1, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className={`block ${i === 2 ? "italic text-[#CDEA68]" : "text-white"}`}
                  >
                    {line}
                    {i === 2 && (
                      <motion.span
                        initial={{ scale: 0, rotate: -180 }}
                        animate={!loading ? { scale: 1, rotate: 0 } : {}}
                        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                        className="ml-4 inline-block text-[#CDEA68]"
                      >
                        *
                      </motion.span>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Freelance web developer and AI automation engineer in Mumbai, India—building custom
              websites, MERN Stack &amp; Next.js applications, mobile apps, and SaaS platforms for
              clients in India, the USA, UK, and UAE.
            </p>
          </motion.div>

          {/* Right portrait */}
          <motion.div
            initial={{ opacity: 0, x: 120, scale: 0.9 }}
            animate={!loading ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: heroImgY }}
            className="relative md:col-span-4"
          >
            <div className="relative overflow-hidden border border-[#2A2A2A]">
              <img
                src={heroPortrait}
                alt="Sattva Doshi — full stack developer portrait"
                width={896}
                height={1216}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-auto w-full grayscale-[0.2]"
              />
              {/* Curtain reveal */}
              <motion.div
                initial={{ scaleY: 1 }}
                animate={!loading ? { scaleY: 0 } : {}}
                transition={{ duration: 1, delay: 1.1, ease: [0.76, 0, 0.24, 1] }}
                style={{ transformOrigin: "top" }}
                className="absolute inset-0 bg-[#CDEA68]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <span className="pill">Mumbai · IN</span>
                <span className="label text-white/80">2026</span>
              </div>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute -left-6 -top-6 hidden h-20 w-20 rounded-full bg-[#CDEA68] md:block"
              style={{ mixBlendMode: "difference" }}
            />
          </motion.div>
        </div>

        <div className="mt-16">
          <div className="hr" />
          <div className="flex items-center justify-between py-5">
            <div className="label">Based in Mumbai, India • Open to Remote</div>
            <div className="label">(Scroll to explore ↓)</div>
          </div>
          <div className="hr" />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="marquee relative overflow-hidden border-y border-[#CDEA68] py-6">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span
              key={i}
              className="text-[clamp(24px,3vw,40px)] font-bold uppercase tracking-tight"
            >
              {m} <span className="mx-6 text-[#CDEA68]">•</span>
            </span>
          ))}
        </div>
      </section>

      {/* ABOUT — lime accent panel */}
      <section className="pad bg-[#CDEA68] py-[12vh] text-black">
        <Reveal>
          <h2 className="mb-12 text-[11px] font-medium uppercase tracking-[0.2em] text-black/60">
            (About Sattva Doshi · Mumbai, India)
          </h2>
        </Reveal>
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-3">
            <Reveal>
              <p
  className="font-light leading-[1.15] tracking-tight"
  style={{ fontSize: "clamp(28px, 3.6vw, 52px)" }}
>
  I'm Sattva Doshi, a full-stack web developer and AI automation engineer in Mumbai building{" "}
  <span className="italic underline decoration-black/40 underline-offset-4">
    custom websites, SaaS platforms
  </span>{" "}
  and intelligent AI agents for startups and businesses worldwide.
</p>
            </Reveal>
            <Reveal delay={0.2}>
              <div
                className="mt-10 flex flex-wrap gap-4"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-black bg-black px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] text-[#CDEA68] transition-colors hover:bg-transparent hover:text-black"
                >
                  View Projects ↗
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-black/60 bg-transparent px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] text-black transition-colors hover:border-black"
                >
                  About Me ↗
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-black/60 bg-transparent px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] text-black transition-colors hover:border-black"
                >
                  Get in touch ↗
                </a>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 gap-px bg-black/20">
              {STATS.map((s, i) => {
                const num = parseFloat(s.n);
                const suffix = s.n.replace(/[\d.]/g, "");
                return (
                  <Reveal key={s.l} delay={i * 0.1}>
                    <div className="bg-[#CDEA68] p-6">
                      <div className="text-[clamp(36px,4vw,56px)] font-bold leading-none text-black">
                        <CountUp to={num} suffix={suffix} />
                      </div>
                      <div className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-black/70">
                        {s.l}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="hr" />

      {/* FEATURED — horizontal scroll (desktop: parallax sticky, mobile: swipeable row) */}

      {/* ── DESKTOP parallax version ── */}
      <section ref={horizRef} className="relative hidden h-[280vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-[12vh]">
          <div className="pad mb-12 flex items-end justify-between">
            <Reveal>
              <h2
                className="font-bold leading-none tracking-tight"
                style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
              >
                Selected Work
              </h2>
            </Reveal>
            <Link to="/projects" className="label hover:text-[#CDEA68]">
              View All →
            </Link>
          </div>
          <motion.div style={{ x: horizX }} className="flex gap-6 px-[5vw]">
            {FEATURED.map((p) => (
              <motion.div
                key={p.n}
                whileHover={{ scale: 1.03 }}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                onClick={() => setOpenProj(p)}
                className="group relative h-[60vh] w-[400px] flex-shrink-0 overflow-hidden rounded-xl border border-[#2A2A2A] hover:border-[#CDEA68] shadow-2xl"
                style={{ background: PROJECT_BG }}
              >
                <img
                  src={p.image}
                  alt={`${p.title} — ${p.category} project by Sattva Doshi`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-600 transform rounded-xl filter brightness-90 saturate-90 group-hover:scale-105 group-hover:opacity-100 group-hover:brightness-110 group-hover:saturate-125"
                />
                <div className="absolute inset-0 flex select-none items-center justify-center">
                  <span className="text-center text-[56px] font-bold uppercase leading-none text-white/[0.03] tracking-tight">
                    {p.title}
                  </span>
                </div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/70 via-transparent to-transparent group-hover:from-black/30" />
                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <div className="flex items-start justify-between">
                    <span className="label text-white/60">/{p.n}</span>
                    <span className="pill">{p.category}</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold leading-tight">{p.title}</h3>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {p.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="text-[10px] uppercase tracking-[0.15em] text-white/60"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <motion.span
                        whileHover={{ rotate: 45 }}
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-lg group-hover:border-[#CDEA68] group-hover:text-[#CDEA68]"
                      >
                        ↗
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── MOBILE swipeable version ── */}
      <section className="block md:hidden py-[8vh]">
        <div className="pad mb-8 flex items-end justify-between">
          <Reveal>
            <h2
              className="font-bold leading-none tracking-tight"
              style={{ fontSize: "clamp(32px, 9vw, 56px)" }}
            >
              Selected Work
            </h2>
          </Reveal>
          <Link to="/projects" className="label hover:text-[#CDEA68]">
            View All →
          </Link>
        </div>
        {/* Swipe hint label */}
        <div className="px-[5vw] mb-4">
          <span className="label text-white/40">← swipe to explore →</span>
        </div>
        <div
          className="flex gap-4 overflow-x-auto px-[5vw] pb-4"
          style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}
        >
          <style>{`.mobile-cards-track::-webkit-scrollbar { display: none; }`}</style>
          {FEATURED.map((p) => (
            <motion.div
              key={p.n}
              onClick={() => setOpenProj(p)}
              className="group relative flex-shrink-0 overflow-hidden rounded-xl border border-[#2A2A2A] shadow-2xl"
              style={{
                width: "80vw",
                height: "55vw",
                minHeight: "240px",
                maxHeight: "340px",
                background: PROJECT_BG,
                scrollSnapAlign: "start",
              }}
            >
              <img
                src={p.image}
                alt={`${p.title} — ${p.category} project by Sattva Doshi`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-80 rounded-xl"
              />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-between p-4">
                <div className="flex items-start justify-between">
                  <span className="label text-white/60">/{p.n}</span>
                  <span className="pill">{p.category}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold leading-tight">{p.title}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {p.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] uppercase tracking-[0.15em] text-white/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-white/30 text-sm">
                      ↗
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="hr" />

      {/* SERVICES — internal links to dedicated service pages */}
      <section id="services" className="pad py-[12vh]">
        <Reveal>
          <div className="label mb-6">(Services · Mumbai &amp; Global)</div>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2
              className="font-bold leading-none tracking-tight"
              style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
            >
              How I <span className="italic text-[#CDEA68]">help teams ship.</span>
            </h2>
            <Link to="/blog" className="label hover:text-[#CDEA68]">
              Read Insights →
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-px bg-[#2A2A2A] md:grid-cols-2">
          {[
            {
              n: "01",
              title: "Website Development in Mumbai",
              desc: "High-converting business websites, landing pages, and custom web applications engineered for speed, SEO, and lead generation.",
              to: "/website-development-mumbai" as const,
            },
            {
              n: "02",
              title: "AI Automation & AI Agents",
              desc: "Custom AI agents, OpenAI/LangChain workflows, and automated operations that save hours of manual work every week.",
              to: "/ai-automation" as const,
            },
            {
              n: "03",
              title: "Mobile App Development",
              desc: "Cross-platform iOS and Android apps built with React Native and Flutter—real-time tracking, payments, and clean UX.",
              to: "/mobile-app-development" as const,
            },
            {
              n: "04",
              title: "Full-Stack & SaaS Development",
              desc: "End-to-end MERN Stack, React.js, Next.js, and Node.js SaaS platforms deployed on AWS with scalable APIs and billing.",
              to: "/full-stack-development" as const,
            },
          ].map((svc, idx) => (
            <Reveal key={svc.n} delay={idx * 0.06}>
              <Link
                to={svc.to}
                className="group flex h-full flex-col justify-between bg-[#0F0F0F] p-8 transition-colors hover:bg-[#141414]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="label">/{svc.n}</span>
                    <span className="text-lg text-white/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#CDEA68]">
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight group-hover:text-[#CDEA68] md:text-3xl">
                    {svc.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{svc.desc}</p>
                </div>
                <div className="mt-8 text-xs uppercase tracking-[0.15em] text-[#CDEA68]">
                  Explore Service →
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="hr" />

      {/* EXPERIENCE — animated timeline */}
      <section id="experience" className="pad py-[12vh]">
        <Reveal>
          <div className="label mb-6">(Experience)</div>
          <h2
            className="mb-16 font-bold leading-none tracking-tight"
            style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
          >
            Where I've shipped.
          </h2>
        </Reveal>

        <div ref={expRef} className="relative pl-8 md:pl-16">
          {/* track — centered under the dots (dot center: 14px mobile, 38px md) */}
          <div className="absolute left-[13px] top-2 h-[calc(100%-1rem)] w-[2px] bg-[#2A2A2A] md:left-[37px]" />
          {/* progress line */}
          <motion.div
            style={{ height: lineH }}
            className="absolute left-[13px] top-2 w-[2px] origin-top bg-[#CDEA68] md:left-[37px]"
          />

          {EXPERIENCE.map((e, i) => (
            <TimelineItem key={i} e={e} />
          ))}
        </div>
      </section>

      <div className="hr" />

      {/* TESTIMONIALS — bento */}
      <section className="pad py-[12vh]">
        <Reveal>
          <div className="label mb-6">(Testimonials)</div>
          <h2
            className="mb-12 font-bold leading-none tracking-tight"
            style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
          >
            Kind words.
          </h2>
        </Reveal>
        <div className="grid auto-rows-[180px] grid-cols-1 gap-4 md:grid-cols-4">
          {TESTIMONIALS.map((t, i) => {
            const span =
              t.size === "lg"
                ? "md:col-span-2 md:row-span-2"
                : t.size === "md"
                  ? "md:col-span-2"
                  : "md:col-span-1";
            const isAccent = i === 0;
            return (
              <Reveal key={i} delay={i * 0.06} className={span}>
                <div
                  className={`group flex h-full flex-col justify-between border p-6 transition-colors ${
                    isAccent
                      ? "border-[#CDEA68] bg-[#CDEA68] text-black"
                      : "border-[#2A2A2A] bg-[#141414] text-white hover:border-[#CDEA68]"
                  }`}
                >
                  <p
                    className={`leading-snug ${
                      t.size === "lg"
                        ? "text-2xl md:text-3xl"
                        : t.size === "md"
                          ? "text-lg"
                          : "text-base"
                    } ${isAccent ? "font-medium" : "font-light text-white/90"}`}
                  >
                    “{t.quote}”
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <div
                        className={`text-sm font-medium ${isAccent ? "text-black" : "text-white"}`}
                      >
                        {t.name}
                      </div>
                      <div
                        className={`text-[11px] uppercase tracking-[0.15em] ${isAccent ? "text-black/70" : "text-white/50"}`}
                      >
                        {t.role}
                      </div>
                    </div>
                    <span className={`text-2xl ${isAccent ? "text-black" : "text-[#CDEA68]"}`}>
                      “
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <div className="hr" />

      {/* CONTACT CTA */}
      <section id="contact" className="pad py-[18vh] text-center">
        <Reveal>
          <h2
            className="font-bold leading-[0.95] tracking-tighter"
            style={{ fontSize: "clamp(50px, 10vw, 160px)" }}
          >
            <span className="block">LET'S BUILD</span>
            <span className="block">SOMETHING</span>
            <span className="block italic text-[#CDEA68]">GREAT.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="mailto:hello@Sattvadoshi.dev"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="mt-12 inline-block border-b border-white/40 pb-2 text-[clamp(20px,2.4vw,36px)] font-light hover:border-[#CDEA68] hover:text-[#CDEA68]"
          >
            hello@Sattvadoshi.dev
          </a>
        </Reveal>
        <Reveal delay={0.3}>
          <div
            className="mt-12 flex flex-wrap justify-center gap-4"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <MagneticButton variant="lime" href="mailto:hello@Sattvadoshi.dev">
              Start a Project
            </MagneticButton>
            <MagneticButton variant="ghost" href="https://www.linkedin.com/in/sattva-doshi/">
              LinkedIn ↗
            </MagneticButton>
          </div>
        </Reveal>
        <div className="label mt-12">Based in Mumbai • Available for work worldwide</div>
      </section>

      <div className="hr" />

      {/* FOOTER */}
      <footer className="pad py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-2xl font-bold tracking-tight">Sattva DOSHI</div>
            <div className="label mt-2">Full-Stack &amp; AI Automation Developer · Mumbai, India</div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            <Link to="/" className="text-sm text-white/70 hover:text-[#CDEA68]">
              Home
            </Link>
            <Link to="/about" className="text-sm text-white/70 hover:text-[#CDEA68]">
              About
            </Link>
            <Link to="/projects" className="text-sm text-white/70 hover:text-[#CDEA68]">
              Projects
            </Link>
            <Link to="/website-development-mumbai" className="text-sm text-white/70 hover:text-[#CDEA68]">
              Web Dev
            </Link>
            <Link to="/ai-automation" className="text-sm text-white/70 hover:text-[#CDEA68]">
              AI Automation
            </Link>
            <Link to="/mobile-app-development" className="text-sm text-white/70 hover:text-[#CDEA68]">
              Mobile Apps
            </Link>
            <Link to="/full-stack-development" className="text-sm text-white/70 hover:text-[#CDEA68]">
              Full-Stack
            </Link>
            <Link to="/blog" className="text-sm text-white/70 hover:text-[#CDEA68]">
              Blog
            </Link>
          </div>
          <div
            className="flex gap-4 md:justify-end"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <a
              href="https://github.com/SattvaDoshi"
              target="_blank"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
            >
              <Github size={16} />
            </a>
            <a
            target="_blank"    
              href="https://www.linkedin.com/in/sattva-doshi/"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://x.com/Sattva_Doshi"
              target="_blank"
              aria-label="Twitter"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
            >
              <Twitter size={16} />
            </a>
            <a
              href="https://www.instagram.com/__sattva__10/"
              target="_blank"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A2A2A] pt-6">
          <div className="label">©2026 Sattva Doshi</div>
          <div className="label">Designed & Built with ♥ in Mumbai</div>
        </div>
      </footer>

      {/* PROJECT MODAL (for featured cards) */}
      <AnimatePresence>
        {openProj && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/70"
            onClick={() => setOpenProj(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-full overflow-y-auto bg-[#0F0F0F] p-[5vw] md:w-[60%]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <span className="label">/{openProj.n}</span>
                <button
                  onClick={() => setOpenProj(null)}
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                  className="text-sm uppercase tracking-[0.15em] hover:text-[#CDEA68]"
                >
                  Close ✕
                </button>
              </div>
              <h3
                className="mt-8 font-bold leading-none tracking-tight"
                style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
              >
                {openProj.title}
              </h3>
              <span className="pill mt-6 inline-flex">{openProj.category}</span>
              <div
                className="mt-8 aspect-[16/9] w-full overflow-hidden border border-[#2A2A2A]"
                style={{ background: PROJECT_BG }}
              >
                <img
                  src={openProj.image}
                  alt={openProj.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-8 text-lg text-white/80">{openProj.desc}</p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <div className="label">Impact</div>
                  <div className="mt-2 text-xl text-[#CDEA68]">{openProj.impact}</div>
                </div>
                <div>
                  <div className="label">Tech Stack</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {openProj.tech.map((t) => (
                      <span key={t} className="pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {openProj.live !== "#" && (
                <div
                  className="mt-10"
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                >
                  <MagneticButton variant="lime" href={openProj.live}>
                    Visit Live ↗
                  </MagneticButton>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
