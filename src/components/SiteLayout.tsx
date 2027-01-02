import { Link } from "@tanstack/react-router";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import { CONTACT_EMAIL } from "@/lib/seo";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export default function SiteLayout({
  children,
  breadcrumbs,
}: {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}) {
  return (
    <div
      className="min-h-screen bg-[#0F0F0F] text-white site-root"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <CustomCursor />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&display=swap');
        .site-root, .site-root * { font-family: 'DM Sans', sans-serif; }
        @media (pointer: fine) { .site-root, .site-root * { cursor: none; } }
        .label { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #888; font-weight: 400; }
        .pill { display:inline-flex; align-items:center; gap:8px; border:1px solid #CDEA68; color:#CDEA68; padding:4px 12px; border-radius:9999px; font-size:11px; letter-spacing:0.15em; text-transform:uppercase; }
        .hr { height: 1px; background: #2A2A2A; width: 100%; }
      `}</style>

      <header>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A2A2A] px-[5vw] py-5"
        >
          <Link to="/" className="text-sm font-bold uppercase tracking-[0.2em] hover:text-[#CDEA68]">
            ← Sattva Doshi
          </Link>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/" className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]">
              Home
            </Link>
            <Link to="/about" className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]">
              About
            </Link>
            <Link to="/projects" className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]">
              Projects
            </Link>
            <Link
              to="/website-development-mumbai"
              className="hidden text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68] md:inline"
            >
              Services
            </Link>
            <Link to="/blog" className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#CDEA68]">
              Blog
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rounded-full bg-[#CDEA68] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-black transition-opacity hover:opacity-90"
            >
              Hire Me
            </a>
          </div>
        </nav>

        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="px-[5vw] pt-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.15em] text-white/50">
              {breadcrumbs.map((bc, idx) => (
                <li key={bc.label} className="flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {bc.to ? (
                    <Link to={bc.to} className="hover:text-[#CDEA68]">
                      {bc.label}
                    </Link>
                  ) : (
                    <span className="text-[#CDEA68]">{bc.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-[#2A2A2A] px-[5vw] py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="text-xl font-bold tracking-tight">SATTVA DOSHI</div>
            <p className="label mt-2">Full-Stack &amp; AI Automation Developer · Mumbai, India</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 inline-block text-sm text-[#CDEA68] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <div className="label mb-3">Navigation</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/" className="hover:text-[#CDEA68]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#CDEA68]">About Sattva Doshi</Link></li>
              <li><Link to="/projects" className="hover:text-[#CDEA68]">Projects</Link></li>
              <li><Link to="/blog" className="hover:text-[#CDEA68]">Blog &amp; Guides</Link></li>
            </ul>
          </div>
          <div>
            <div className="label mb-3">Services</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/website-development-mumbai" className="hover:text-[#CDEA68]">
                  Website Development Mumbai
                </Link>
              </li>
              <li>
                <Link to="/ai-automation" className="hover:text-[#CDEA68]">
                  AI Automation &amp; AI Agents
                </Link>
              </li>
              <li>
                <Link to="/mobile-app-development" className="hover:text-[#CDEA68]">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link to="/full-stack-development" className="hover:text-[#CDEA68]">
                  Full-Stack &amp; SaaS Development
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="label mb-3">Connect</div>
            <div className="flex gap-3">
              <a
                href="https://github.com/SattvaDoshi"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/sattva-doshi/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://x.com/Sattva_Doshi"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
              >
                <Twitter size={16} />
              </a>
              <a
                href="https://www.instagram.com/__sattva__10/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#2A2A2A] hover:border-[#CDEA68] hover:text-[#CDEA68]"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A2A2A] pt-6">
          <div className="label">©2026 Sattva Doshi</div>
          <div className="label">Mumbai, Maharashtra, India · Serving Clients Worldwide</div>
        </div>
      </footer>
    </div>
  );
}
