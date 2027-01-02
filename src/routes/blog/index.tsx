import { createFileRoute, Link } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import JsonLd from "@/components/JsonLd";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { breadcrumbJsonLd, buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  component: BlogIndexPage,
  head: () =>
    buildSeoHead({
      title: "Blog & Engineering Guides | Web Development, SaaS & AI Automation — Sattva Doshi",
      description:
        "Practical guides on website development costs in Mumbai, MERN Stack vs Next.js, custom SaaS engineering, and AI automation for businesses by Sattva Doshi.",
      path: "/blog",
    }),
});

function BlogIndexPage() {
  return (
    <SiteLayout
      breadcrumbs={[
        { label: "Home", to: "/" },
        { label: "Blog" },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className="px-[5vw] pb-[8vh] pt-[7vh]">
        <div className="label mb-4">(Insights &amp; Guides · {BLOG_ARTICLES.length})</div>
        <h1
          className="max-w-4xl font-bold leading-[0.98] tracking-tighter"
          style={{ fontSize: "clamp(40px, 6.5vw, 96px)" }}
        >
          Engineering <span className="italic text-[#CDEA68]">notes.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/75">
          Practical guides for founders and businesses on website development in Mumbai, MERN Stack
          vs. Next.js, custom SaaS architecture, and AI automation.
        </p>

        <div className="mt-12 grid gap-px bg-[#2A2A2A] md:grid-cols-2">
          {BLOG_ARTICLES.map((article) => (
            <article key={article.slug} className="flex flex-col justify-between bg-[#0F0F0F] p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="pill">{article.category}</span>
                  <span className="label">{article.readTime}</span>
                </div>
                <h2 className="mt-6 text-2xl font-bold tracking-tight md:text-3xl">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: article.slug }}
                    className="hover:text-[#CDEA68]"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{article.description}</p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-[#2A2A2A] pt-5">
                <span className="label">{article.publishedAt}</span>
                <Link
                  to="/blog/$slug"
                  params={{ slug: article.slug }}
                  className="text-xs uppercase tracking-[0.15em] text-[#CDEA68] hover:underline"
                >
                  Read Article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
