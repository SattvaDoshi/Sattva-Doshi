import { Link } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import JsonLd from "@/components/JsonLd";
import { PROJECTS, type Project } from "@/lib/portfolio-data";
import {
  breadcrumbJsonLd,
  CONTACT_EMAIL,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";

export interface ServiceOffering {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface RelatedServiceLink {
  title: string;
  description: string;
  to: string;
}

export interface ServicePageProps {
  path: string;
  serviceType: string;
  schemaName: string;
  schemaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string;
  audienceHeading: string;
  audienceCopy: string;
  offeringsHeading: string;
  offerings: ServiceOffering[];
  technologies: string[];
  projectNumbers: string[];
  faqs: ServiceFaq[];
  relatedServices: RelatedServiceLink[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export default function ServicePage({
  path,
  serviceType,
  schemaName,
  schemaDescription,
  eyebrow,
  h1,
  h1Accent,
  intro,
  audienceHeading,
  audienceCopy,
  offeringsHeading,
  offerings,
  technologies,
  projectNumbers,
  faqs,
  relatedServices,
  ctaTitle,
  ctaSubtitle,
}: ServicePageProps) {
  const matchedProjects: Project[] = projectNumbers
    .map((n) => PROJECTS.find((p) => p.n === n))
    .filter((p): p is Project => Boolean(p));

  return (
    <SiteLayout
      breadcrumbs={[
        { label: "Home", to: "/" },
        { label: serviceType },
      ]}
    >
      <JsonLd
        data={[
          serviceJsonLd({
            name: schemaName,
            description: schemaDescription,
            path,
            serviceType,
          }),
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: serviceType, path },
          ]),
        ]}
      />

      {/* HERO */}
      <section className="px-[5vw] pb-[8vh] pt-[7vh]">
        <div className="label mb-5">{eyebrow}</div>
        <h1
          className="max-w-5xl font-bold leading-[0.98] tracking-tighter"
          style={{ fontSize: "clamp(38px, 6vw, 88px)" }}
        >
          {h1} <span className="italic text-[#CDEA68]">{h1Accent}</span>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(serviceType + " Inquiry")}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#CDEA68] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-black"
          >
            Discuss Your Project ↗
          </a>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white hover:border-[#CDEA68] hover:text-[#CDEA68]"
          >
            View Portfolio ↗
          </Link>
        </div>
      </section>

      <div className="hr" />

      {/* WHO IT'S FOR & APPROACH */}
      <section className="px-[5vw] py-[8vh]">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="label mb-3">(Overview)</div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{audienceHeading}</h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-base leading-relaxed text-white/75 md:text-lg">{audienceCopy}</p>
          </div>
        </div>
      </section>

      <div className="hr" />

      {/* DELIVERABLES / CAPABILITIES */}
      <section className="px-[5vw] py-[9vh]">
        <div className="label mb-4">(What I Build)</div>
        <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-5xl">{offeringsHeading}</h2>
        <div className="grid gap-px bg-[#2A2A2A] md:grid-cols-2">
          {offerings.map((item, idx) => (
            <div key={item.title} className="bg-[#0F0F0F] p-8">
              <div className="label text-[#CDEA68]">/0{idx + 1}</div>
              <h3 className="mt-4 text-xl font-bold md:text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section className="border-t border-[#2A2A2A] px-[5vw] py-[8vh]">
        <div className="label mb-4">(Technologies &amp; Tooling)</div>
        <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-4xl">
          Production-proven stack
        </h2>
        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <span key={tech} className="pill">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* RELEVANT PROJECTS */}
      {matchedProjects.length > 0 && (
        <section className="border-t border-[#2A2A2A] px-[5vw] py-[9vh]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="label mb-3">(Selected Proof)</div>
              <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
                Relevant <span className="italic text-[#CDEA68]">projects.</span>
              </h2>
            </div>
            <Link to="/projects" className="label hover:text-[#CDEA68]">
              View All Projects →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {matchedProjects.map((p) => (
              <article
                key={p.n}
                className="flex flex-col justify-between border border-[#2A2A2A] bg-[#141414] overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1A1A1A]">
                    <img
                      src={p.image}
                      alt={`${p.title} — ${p.category} project by Sattva Doshi`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="label">/{p.n}</span>
                      <span className="pill">{p.category}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm text-white/65">{p.desc}</p>
                    <p className="mt-4 text-xs text-[#CDEA68]">{p.impact}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-[#2A2A2A] px-6 py-4">
                  {p.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#2A2A2A] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-white/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* FAQS */}
      <section className="border-t border-[#2A2A2A] px-[5vw] py-[9vh]">
        <div className="label mb-4">(FAQ)</div>
        <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-5xl">
          Frequently asked <span className="italic text-[#CDEA68]">questions.</span>
        </h2>
        <div className="divide-y divide-[#2A2A2A] border-y border-[#2A2A2A]">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <h3 className="text-lg font-bold md:text-xl">{faq.question}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="border-t border-[#2A2A2A] px-[5vw] py-[8vh]">
        <div className="label mb-4">(Related Services)</div>
        <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-4xl">
          Explore other capabilities
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {relatedServices.map((rel) => (
            <Link
              key={rel.to}
              to={rel.to}
              className="group border border-[#2A2A2A] bg-[#141414] p-6 transition-colors hover:border-[#CDEA68]"
            >
              <h3 className="text-lg font-bold group-hover:text-[#CDEA68]">{rel.title}</h3>
              <p className="mt-2 text-sm text-white/65">{rel.description}</p>
              <span className="mt-4 inline-block text-xs uppercase tracking-[0.15em] text-[#CDEA68]">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#2A2A2A] bg-[#CDEA68] px-[5vw] py-[10vh] text-black">
        <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">{ctaTitle}</h2>
        <p className="mt-4 max-w-2xl text-base text-black/80 md:text-lg">{ctaSubtitle}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(serviceType + " Inquiry")}`}
            className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#CDEA68]"
          >
            Email {CONTACT_EMAIL} ↗
          </a>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full border border-black px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-black"
          >
            About Sattva Doshi ↗
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
