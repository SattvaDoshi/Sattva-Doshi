import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/ServicePage";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/website-development-mumbai")({
  component: WebsiteDevelopmentMumbaiPage,
  head: () =>
    buildSeoHead({
      title: "Website Developer in Mumbai | Freelance Web Development Services — Sattva Doshi",
      description:
        "Looking for a freelance website developer in Mumbai? Sattva Doshi builds fast, SEO-ready business websites, e-commerce stores, and custom web applications for Indian & global clients.",
      path: "/website-development-mumbai",
    }),
});

function WebsiteDevelopmentMumbaiPage() {
  return (
    <ServicePage
      path="/website-development-mumbai"
      serviceType="Website Development in Mumbai"
      schemaName="Website Development Services in Mumbai"
      schemaDescription="Custom business websites, e-commerce platforms, and responsive web applications built by Sattva Doshi, a freelance web developer in Mumbai, Maharashtra, India."
      eyebrow="(Website Development · Mumbai, Maharashtra, India)"
      h1="Website Developer in"
      h1Accent="Mumbai."
      intro="I design and engineer fast, conversion-focused business websites, e-commerce platforms, and custom web applications for startups and SMEs in Mumbai, across India, and internationally in the USA, UK, and UAE."
      audienceHeading="Built for businesses that need speed, credibility, and leads."
      audienceCopy="Many business websites look generic, load slowly on mobile networks, and fail to rank on Google. As a freelance web developer in Mumbai, I build websites from the ground up with clean React, Next.js, or TypeScript architecture, technical SEO baked in, sub-second asset optimization, and clear calls to action that convert visitors into enquiries."
      offeringsHeading="Website development services."
      offerings={[
        {
          title: "Business & Corporate Websites",
          description:
            "Custom-designed company websites with clear service positioning, fast mobile performance, structured data, and contact workflows tailored for lead generation.",
        },
        {
          title: "E-Commerce & Booking Platforms",
          description:
            "Full-featured online stores and booking portals with Razorpay or Stripe payments, inventory management, coupon systems, and admin dashboards.",
        },
        {
          title: "Landing Pages & Portfolio Sites",
          description:
            "High-impact product launch pages and brand portfolios with smooth animations, Core Web Vitals optimization, and clean analytics tracking.",
        },
        {
          title: "Technical SEO & Performance Rebuilds",
          description:
            "Upgrading slow legacy websites to modern React or Next.js stacks with SSR/SSG, semantic HTML, schema markup, and optimized images.",
        },
      ]}
      technologies={[
        "React.js",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
        "PostgreSQL",
        "Razorpay",
        "Stripe",
        "Vercel",
        "AWS",
      ]}
      projectNumbers={["10", "01", "02"]}
      faqs={[
        {
          question: "How much does website development cost in Mumbai?",
          answer:
            "Pricing depends on scope: a clean business website or landing page typically starts lower than a custom e-commerce store or booking platform with an admin dashboard and payment gateway. After a quick 15-minute discovery call, I share a transparent fixed-price or milestone quote.",
        },
        {
          question: "How long does it take to build a business website?",
          answer:
            "A focused business website or portfolio usually takes 2 to 3 weeks, while custom e-commerce or booking platforms with admin panels take 4 to 8 weeks.",
        },
        {
          question: "Do you work with clients outside Mumbai and India?",
          answer:
            "Yes. While I am based in Mumbai, Maharashtra, I work remotely with startups, agencies, and founders across India as well as in the USA, UK, and UAE.",
        },
        {
          question: "Will my website be SEO-friendly and mobile-responsive?",
          answer:
            "Yes. Every website is built mobile-first with compressed images, clean heading hierarchy, canonical URLs, sitemap/robots configuration, and structured JSON-LD data.",
        },
      ]}
      relatedServices={[
        {
          title: "Full-Stack & SaaS Development",
          description: "Custom MERN Stack, React.js, Next.js, and Node.js web applications.",
          to: "/full-stack-development",
        },
        {
          title: "AI Automation & AI Agents",
          description: "Automate lead capture, support, and internal workflows with AI.",
          to: "/ai-automation",
        },
        {
          title: "Mobile App Development",
          description: "Cross-platform iOS and Android apps with React Native and Flutter.",
          to: "/mobile-app-development",
        },
      ]}
      ctaTitle="Need a reliable website developer in Mumbai?"
      ctaSubtitle="Share your goals and timeline, and I'll reply with a clear technical plan and estimate."
    />
  );
}
