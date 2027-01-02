import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/ServicePage";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/full-stack-development")({
  component: FullStackDevelopmentPage,
  head: () =>
    buildSeoHead({
      title: "Full Stack & MERN Stack Developer in Mumbai | Next.js & SaaS — Sattva Doshi",
      description:
        "Hire Sattva Doshi, a Full-Stack, MERN Stack, React.js & Next.js Developer in Mumbai building custom web applications and scalable SaaS platforms for India, USA, UK & UAE.",
      path: "/full-stack-development",
    }),
});

function FullStackDevelopmentPage() {
  return (
    <ServicePage
      path="/full-stack-development"
      serviceType="Full-Stack & SaaS Development"
      schemaName="Full-Stack, MERN Stack & SaaS Application Development"
      schemaDescription="End-to-end full-stack web application and SaaS development using React.js, Next.js, Node.js, MongoDB, PostgreSQL, and AWS by Sattva Doshi in Mumbai, India."
      eyebrow="(Full-Stack · MERN · Next.js · SaaS)"
      h1="Full-Stack &amp; SaaS"
      h1Accent="Development."
      intro="I architect and ship production-grade MERN Stack, React.js, Next.js, and Node.js web applications and multi-tenant SaaS platforms—engineered for security, speed, and long-term maintainability."
      audienceHeading="From MVP to production SaaS on AWS."
      audienceCopy="Whether you are a startup founder launching an MVP or a growing company replacing spreadsheets with a custom web application, you need clean architecture from database to UI. Based in Mumbai, India, I work with clients across India, the USA, UK, and UAE to build full-stack applications with reliable APIs, role-based access, billing, and cloud deployment."
      offeringsHeading="Full-stack & SaaS engineering."
      offerings={[
        {
          title: "Custom SaaS Application Development",
          description:
            "Multi-tenant SaaS platforms with authentication, role-based access control, subscription billing (Stripe/Razorpay), and real-time analytics dashboards.",
        },
        {
          title: "MERN Stack & Next.js Applications",
          description:
            "Modern TypeScript applications built with React.js, Next.js, Node.js, Express, MongoDB, or PostgreSQL—structured for clean scaling.",
        },
        {
          title: "Admin Dashboards & Internal Tools",
          description:
            "Custom operational dashboards with CRUD workflows, coupon/discount engines, real-time monitoring via Socket.io, and CSV/PDF reporting.",
        },
        {
          title: "API Engineering & AWS Deployment",
          description:
            "REST and GraphQL APIs, Redis caching, Docker containerization, and AWS/Vercel deployments designed for 99.5%+ uptime.",
        },
      ]}
      technologies={[
        "React.js",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "Redis",
        "GraphQL",
        "Socket.io",
        "Docker",
        "AWS",
      ]}
      projectNumbers={["10", "01", "09"]}
      faqs={[
        {
          question: "Should I build my SaaS with the MERN Stack or Next.js?",
          answer:
            "Next.js is ideal when you need SEO-friendly SSR/SSG marketing pages alongside your app or unified full-stack TypeScript. A decoupled MERN Stack (React + Express/NestJS + MongoDB) works great for heavy real-time dashboards or when sharing APIs with mobile apps.",
        },
        {
          question: "Can you take over or scale an existing React/Node.js codebase?",
          answer:
            "Yes. I regularly audit, refactor, and optimize existing React, Next.js, and Node.js applications—improving API latency, database queries, and deployment pipelines.",
        },
        {
          question: "How do you handle cloud hosting and security?",
          answer:
            "I deploy on AWS, Vercel, or Dockerized environments with proper environment isolation, input validation, rate limiting, and automated backups.",
        },
      ]}
      relatedServices={[
        {
          title: "AI Automation & AI Agents",
          description: "Embed OpenAI and LangChain intelligence into your SaaS product.",
          to: "/ai-automation",
        },
        {
          title: "Website Development in Mumbai",
          description: "Fast marketing websites and e-commerce storefronts.",
          to: "/website-development-mumbai",
        },
        {
          title: "Mobile App Development",
          description: "Cross-platform React Native & Flutter companion apps.",
          to: "/mobile-app-development",
        },
      ]}
      ctaTitle="Building a custom web app or SaaS platform?"
      ctaSubtitle="Send over your product brief or architecture goals and let's plan your build."
    />
  );
}
