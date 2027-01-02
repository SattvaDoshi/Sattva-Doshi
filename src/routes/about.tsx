import { createFileRoute, Link } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import JsonLd from "@/components/JsonLd";
import heroPortrait from "@/assets/photo.webp";
import { EXPERIENCE, STACK, STATS } from "@/lib/portfolio-data";
import { breadcrumbJsonLd, buildSeoHead, CONTACT_EMAIL, personJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    buildSeoHead({
      title: "About Sattva Doshi | Full-Stack & AI Automation Developer in Mumbai",
      description:
        "Learn about Sattva Doshi, an Information Technology graduate and Freelance Full-Stack Developer & AI Automation Engineer in Mumbai, Maharashtra, India.",
      path: "/about",
      ogType: "profile",
    }),
});

function AboutPage() {
  return (
    <SiteLayout
      breadcrumbs={[
        { label: "Home", to: "/" },
        { label: "About Sattva Doshi" },
      ]}
    >
      <JsonLd
        data={[
          personJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />

      <section className="px-[5vw] py-[8vh]">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="label mb-4">(About · Mumbai, Maharashtra, India)</div>
            <h1
              className="font-bold leading-[0.98] tracking-tighter"
              style={{ fontSize: "clamp(40px, 6.5vw, 96px)" }}
            >
              Sattva <span className="italic text-[#CDEA68]">Doshi.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
              I&apos;m an Information Technology graduate, freelance full-stack developer, and AI
              automation engineer based in Mumbai, Maharashtra, India. I partner with startups,
              agencies, and growing businesses across India, the USA, the UK, and the UAE to build
              fast websites, scalable MERN Stack and Next.js applications, cross-platform mobile
              apps, and custom AI agent workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#CDEA68] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-black"
              >
                Explore Projects ↗
              </Link>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white hover:border-[#CDEA68] hover:text-[#CDEA68]"
              >
                Contact Sattva ↗
              </a>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="overflow-hidden border border-[#2A2A2A]">
              <img
                src={heroPortrait}
                alt="Sattva Doshi — Full-Stack Developer and AI Automation Engineer in Mumbai"
                width={896}
                height={1216}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#2A2A2A] bg-[#CDEA68] px-[5vw] py-12 text-black">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l}>
              <div className="text-4xl font-bold md:text-5xl">{s.n}</div>
              <div className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-black/75">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[5vw] py-[10vh]">
        <div className="label mb-4">(Experience)</div>
        <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-5xl">
          Engineering experience in <span className="italic text-[#CDEA68]">Mumbai.</span>
        </h2>
        <div className="divide-y divide-[#2A2A2A] border-y border-[#2A2A2A]">
          {EXPERIENCE.map((exp) => (
            <div key={exp.company} className="grid gap-4 py-8 md:grid-cols-12">
              <div className="label md:col-span-3">{exp.period}</div>
              <div className="md:col-span-6">
                <h3 className="text-xl font-bold md:text-2xl">
                  {exp.role} <span className="text-white/50">@ {exp.company}</span>
                </h3>
                <p className="mt-2 text-sm text-white/70">{exp.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-[#2A2A2A] px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-white/75"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="label md:col-span-3 md:text-right">{exp.location}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#2A2A2A] px-[5vw] py-[10vh]">
        <div className="label mb-4">(Technical Expertise)</div>
        <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-5xl">
          Core stack &amp; <span className="italic text-[#CDEA68]">services.</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Object.entries(STACK).map(([group, items]) => (
            <div key={group} className="border border-[#2A2A2A] bg-[#141414] p-6">
              <h3 className="text-lg font-bold text-[#CDEA68]">{group}</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          <Link
            to="/website-development-mumbai"
            className="border border-[#2A2A2A] p-5 text-sm font-medium hover:border-[#CDEA68] hover:text-[#CDEA68]"
          >
            Website Development in Mumbai →
          </Link>
          <Link
            to="/ai-automation"
            className="border border-[#2A2A2A] p-5 text-sm font-medium hover:border-[#CDEA68] hover:text-[#CDEA68]"
          >
            AI Automation &amp; AI Agents →
          </Link>
          <Link
            to="/mobile-app-development"
            className="border border-[#2A2A2A] p-5 text-sm font-medium hover:border-[#CDEA68] hover:text-[#CDEA68]"
          >
            Mobile App Development →
          </Link>
          <Link
            to="/full-stack-development"
            className="border border-[#2A2A2A] p-5 text-sm font-medium hover:border-[#CDEA68] hover:text-[#CDEA68]"
          >
            Full-Stack &amp; SaaS Development →
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
