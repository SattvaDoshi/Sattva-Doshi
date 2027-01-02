import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/ServicePage";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/ai-automation")({
  component: AiAutomationPage,
  head: () =>
    buildSeoHead({
      title: "AI Automation Developer in Mumbai | AI Agent Development — Sattva Doshi",
      description:
        "Hire an AI Automation Developer in Mumbai. Sattva Doshi builds custom AI agents, OpenAI & LangChain workflows, and automated business systems for Indian & global teams.",
      path: "/ai-automation",
    }),
});

function AiAutomationPage() {
  return (
    <ServicePage
      path="/ai-automation"
      serviceType="AI Automation & AI Agent Development"
      schemaName="AI Automation and AI Agent Development Services"
      schemaDescription="Custom AI automation workflows, AI agents, OpenAI API integrations, and LangChain systems built by Sattva Doshi in Mumbai, India."
      eyebrow="(AI Automation · Mumbai & Remote Worldwide)"
      h1="AI Automation &"
      h1Accent="AI Agents."
      intro="I help businesses replace repetitive manual workflows with reliable AI automation, custom AI agents, and LLM-powered web tools—built with OpenAI API, LangChain, Python, and Node.js."
      audienceHeading="Practical AI systems that save hours, not hype."
      audienceCopy="Most teams don't need another experimental chatbot—they need dependable automation connected to their actual email, CRM, database, and documents. As an AI automation developer in Mumbai working with Indian, US, UK, and UAE businesses, I engineer production-ready AI agents and API pipelines with clear guardrails, logging, and measurable ROI."
      offeringsHeading="AI automation & agent capabilities."
      offerings={[
        {
          title: "Custom AI Agents & Assistants",
          description:
            "Task-oriented AI agents using LangChain and OpenAI APIs that can search internal knowledge bases, draft responses, qualify leads, and trigger backend actions.",
        },
        {
          title: "Email, CRM & Operations Automation",
          description:
            "Automated email outreach, scheduling, CSV/data processing, and webhook pipelines built with Node.js, Python, and SendGrid/Nodemailer.",
        },
        {
          title: "AI-Powered SaaS & Content Tools",
          description:
            "End-to-end web applications powered by LLMs for content generation, document summarization, and workflow orchestration with usage limits and billing.",
        },
        {
          title: "RAG & Vector Search Pipelines",
          description:
            "Retrieval-Augmented Generation using Pinecone and embeddings so your AI tools answer accurately from your own company docs and product catalogs.",
        },
      ]}
      technologies={[
        "OpenAI API",
        "LangChain",
        "Python",
        "Node.js",
        "Pinecone",
        "Hugging Face",
        "TypeScript",
        "Next.js",
        "MongoDB",
        "PostgreSQL",
        "Docker",
      ]}
      projectNumbers={["05", "04", "10"]}
      faqs={[
        {
          question: "What can AI automation do for a small or mid-sized business?",
          answer:
            "Common high-ROI use cases include automated lead qualification, personalized email campaigns, customer support triage, internal document Q&A, and generating product or marketing drafts.",
        },
        {
          question: "What is the difference between a basic chatbot and an AI agent?",
          answer:
            "A basic chatbot only replies to prompts with text. An AI agent can plan steps, query your database or APIs, call external tools, and complete multi-step workflows reliably.",
        },
        {
          question: "How do you control AI API costs and accuracy?",
          answer:
            "I use prompt engineering, structured JSON outputs, caching with Redis, retrieval grounding (RAG), and model routing so you get consistent results without runaway token bills.",
        },
        {
          question: "Can you integrate AI automation into our existing web app?",
          answer:
            "Yes. I can build standalone AI tools or integrate OpenAI/LangChain microservices directly into your existing React, Next.js, Node.js, or Python stack.",
        },
      ]}
      relatedServices={[
        {
          title: "Full-Stack & SaaS Development",
          description: "Wrap your AI workflows into a scalable multi-tenant SaaS product.",
          to: "/full-stack-development",
        },
        {
          title: "Website Development in Mumbai",
          description: "High-converting websites with automated lead capture.",
          to: "/website-development-mumbai",
        },
        {
          title: "Mobile App Development",
          description: "Bring AI-powered features to iOS and Android users.",
          to: "/mobile-app-development",
        },
      ]}
      ctaTitle="Ready to automate repetitive workflows with AI?"
      ctaSubtitle="Tell me which manual bottleneck slows your team down, and I'll map out a practical automation solution."
    />
  );
}
