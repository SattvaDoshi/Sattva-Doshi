import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Cloud, type LucideIcon } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiVuedotjs,
  SiRedux,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiExpress,
  SiGraphql,
  SiDocker,
  SiVercel,
  SiRedis,
  SiFirebase,
  SiKubernetes,
  SiOpenai,
  SiTensorflow,
  SiLangchain,
  SiHuggingface,
  SiPytorch,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { PROJECTS, STACK, PROJECT_BG, type Project } from "@/lib/portfolio-data";
import CustomCursor from "@/components/CustomCursor";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, buildSeoHead } from "@/lib/seo";

type AnyIcon = IconType | LucideIcon;
const STACK_ICONS: Record<string, AnyIcon> = {
  "React / Next.js": SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  "Vue.js": SiVuedotjs,
  Redux: SiRedux,
  "Node.js": SiNodedotjs,
  Python: SiPython,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  "Express.js": SiExpress,
  GraphQL: SiGraphql,
  AWS: Cloud,
  Docker: SiDocker,
  Vercel: SiVercel,
  Redis: SiRedis,
  Firebase: SiFirebase,
  Kubernetes: SiKubernetes,
  "OpenAI API": SiOpenai,
  TensorFlow: SiTensorflow,
  Pinecone: Cloud,
  LangChain: SiLangchain,
  "Hugging Face": SiHuggingface,
  PyTorch: SiPytorch,
};
void SiNextdotjs;

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () =>
    buildSeoHead({
      title: "Projects | Web, Mobile, SaaS & AI Portfolio — Sattva Doshi",
      description:
        "Selected web applications, MERN Stack platforms, mobile apps, and AI tools built by Sattva Doshi, Full-Stack Developer in Mumbai.",
      path: "/projects",
    }),
});

const FILTERS = ["All", "Web", "Mobile", "Design", "Analytics"];

function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const [tab, setTab] = useState<keyof typeof STACK>("Frontend");
  const [openProj, setOpenProj] = useState<Project | null>(null);
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div
      className="min-h-screen bg-[#0F0F0F] text-white projects-root"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <CustomCursor />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&display=swap');
        .projects-root, .projects-root * { cursor: none; }
        .label { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #888; }
        .pill { display:inline-flex; align-items:center; gap:8px; border:1px solid #CDEA68; color:#CDEA68; padding:4px 12px; border-radius:9999px; font-size:11px; letter-spacing:0.15em; text-transform:uppercase; }
      `}</style>

      <nav className="flex items-center justify-between px-[5vw] py-6">
        <Link to="/" className="text-sm font-bold uppercase tracking-[0.2em] hover:text-[#CDEA68]">
          ← Sattva Doshi
        </Link>
        <div className="hidden gap-8 md:flex">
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
          <Link to="/projects" className="text-xs uppercase tracking-[0.2em] text-[#CDEA68]">
            Projects
          </Link>
          <Link
            to="/website-development-mumbai"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            Services
          </Link>
          <Link
            to="/blog"
            className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]"
          >
            Blog
          </Link>
        </div>
      </nav>

      <section className="px-[5vw] pb-[8vh] pt-[8vh]">
        <div className="label mb-6">(All Projects · {PROJECTS.length})</div>
        <h1
          className="font-bold leading-[0.95] tracking-tighter"
          style={{ fontSize: "clamp(48px, 9vw, 140px)" }}
        >
          Everything <span className="italic text-[#CDEA68]">I've built.</span>
        </h1>

        <div className="mt-12 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.15em] transition-all ${
                filter === f
                  ? "border-[#CDEA68] bg-[#CDEA68] text-black"
                  : "border-[#2A2A2A] text-white/70 hover:border-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-px bg-[#2A2A2A] md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                layout
                key={p.n}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setOpenProj(p)}
                className="group relative cursor-pointer overflow-hidden bg-[#0F0F0F] transition-colors hover:bg-[#1A1A1A]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1A1A]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-80" />
                  <span className="pill absolute left-4 top-4 bg-black/40 backdrop-blur-sm">
                    {p.category}
                  </span>
                  <span className="label absolute right-4 top-4 text-white/70">/{p.n}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold leading-tight">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#2A2A2A] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.15em] text-[#CDEA68] opacity-0 transition-opacity group-hover:opacity-100">
                    <span>View Case</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="border-t border-[#2A2A2A] px-[5vw] py-[12vh]">
        <div className="label mb-6">(Tech Stack)</div>
        <h2
          className="font-bold leading-none tracking-tight"
          style={{ fontSize: "clamp(36px, 6vw, 80px)" }}
        >
          Tools of the <span className="italic text-[#CDEA68]">trade.</span>
        </h2>
        <div className="mt-12 flex flex-wrap gap-2">
          {(Object.keys(STACK) as (keyof typeof STACK)[]).map((k) => (
            <button
              key={String(k)}
              onClick={() => setTab(k)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.15em] transition-all ${
                tab === k
                  ? "border-[#CDEA68] bg-[#CDEA68] text-black"
                  : "border-[#2A2A2A] text-white/70 hover:border-white"
              }`}
            >
              {String(k)}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={String(tab)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="mt-10 grid gap-px bg-[#2A2A2A] sm:grid-cols-2 md:grid-cols-3"
          >
            {STACK[tab].map((s, i) => {
              const Icon = STACK_ICONS[s] ?? Cloud;
              return (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="group flex items-center gap-4 bg-[#0F0F0F] p-6 transition-colors hover:bg-[#141414]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-[#CDEA68]/40 text-[#CDEA68] transition-all group-hover:border-[#CDEA68] group-hover:bg-[#CDEA68]/10">
                    <Icon size={22} />
                  </span>
                  <span className="text-lg">{s}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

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
                <a
                  href={openProj.live}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#CDEA68] bg-[#CDEA68] px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] text-black"
                >
                  Visit Live ↗
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
