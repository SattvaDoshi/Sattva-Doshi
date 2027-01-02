import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import JsonLd from "@/components/JsonLd";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { articleJsonLd, breadcrumbJsonLd, buildSeoHead, CONTACT_EMAIL } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = BLOG_ARTICLES.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const article = loaderData?.article;
    if (!article) {
      return buildSeoHead({
        title: "Article Not Found | Sattva Doshi",
        description: "The requested article could not be found.",
        path: "/blog",
      });
    }
    return buildSeoHead({
      title: article.seoTitle,
      description: article.description,
      path: `/blog/${article.slug}`,
      ogType: "article",
    });
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { article } = Route.useLoaderData();
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <SiteLayout
      breadcrumbs={[
        { label: "Home", to: "/" },
        { label: "Blog", to: "/blog" },
        { label: article.category },
      ]}
    >
      <JsonLd
        data={[
          articleJsonLd({
            title: article.title,
            description: article.description,
            path: `/blog/${article.slug}`,
            datePublished: article.publishedAt,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: article.title, path: `/blog/${article.slug}` },
          ]),
        ]}
      />

      <article className="px-[5vw] py-[7vh]">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-4">
            <span className="pill">{article.category}</span>
            <span className="label">{article.readTime}</span>
            <span className="label">Published {article.publishedAt}</span>
          </div>

          <h1
            className="mt-6 font-bold leading-[1.05] tracking-tighter"
            style={{ fontSize: "clamp(32px, 5vw, 60px)" }}
          >
            {article.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-white/80">{article.intro}</p>

          <div className="my-10 h-px bg-[#2A2A2A]" />

          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-white/75">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-white/75">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-14 border border-[#2A2A2A] bg-[#141414] p-8">
            <div className="label text-[#CDEA68]">(Written by Sattva Doshi · Mumbai, India)</div>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Need help implementing this for your business? Explore{" "}
              <Link to={article.relatedService.to} className="text-[#CDEA68] underline">
                {article.relatedService.label}
              </Link>{" "}
              or reach out directly at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#CDEA68] underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </article>

      <section className="border-t border-[#2A2A2A] px-[5vw] py-[8vh]">
        <div className="label mb-4">(More Articles)</div>
        <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-4xl">Continue reading</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              to="/blog/$slug"
              params={{ slug: item.slug }}
              className="group border border-[#2A2A2A] bg-[#141414] p-6 transition-colors hover:border-[#CDEA68]"
            >
              <span className="label">{item.category}</span>
              <h3 className="mt-3 text-lg font-bold group-hover:text-[#CDEA68]">{item.title}</h3>
              <span className="mt-4 inline-block text-xs uppercase tracking-[0.15em] text-[#CDEA68]">
                Read →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
