import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/ServicePage";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/mobile-app-development")({
  component: MobileAppDevelopmentPage,
  head: () =>
    buildSeoHead({
      title: "Mobile App Developer in Mumbai | React Native & Flutter Apps — Sattva Doshi",
      description:
        "Freelance Mobile App Developer in Mumbai building cross-platform iOS and Android apps with React Native and Flutter, real-time tracking, and payment integrations.",
      path: "/mobile-app-development",
    }),
});

function MobileAppDevelopmentPage() {
  return (
    <ServicePage
      path="/mobile-app-development"
      serviceType="Mobile App Development"
      schemaName="Mobile App Development Services in Mumbai"
      schemaDescription="Cross-platform iOS and Android mobile application development using React Native and Flutter by Sattva Doshi in Mumbai, India."
      eyebrow="(Mobile App Development · Mumbai & Global)"
      h1="Mobile App Developer in"
      h1Accent="Mumbai."
      intro="I build fast, reliable cross-platform iOS and Android applications using React Native and Flutter—complete with real-time tracking, push notifications, offline storage, and secure payment gateways."
      audienceHeading="One codebase, native-grade performance on iOS & Android."
      audienceCopy="Building two separate native apps doubles your engineering cost and slows down every feature release. Using React Native and Flutter, I help startups and businesses in Mumbai and globally launch polished mobile apps for both iOS and Android from a single, maintainable codebase."
      offeringsHeading="Mobile app development services."
      offerings={[
        {
          title: "On-Demand & Quick Commerce Apps",
          description:
            "Customer and delivery apps with live Google Maps tracking, real-time order status updates, wallet/payment integration, and multi-store support.",
        },
        {
          title: "Fintech & Personal Finance Apps",
          description:
            "Secure mobile apps with offline-first SQLite/Firebase sync, interactive expense charts, budgeting workflows, and clean dark/light interfaces.",
        },
        {
          title: "SaaS & Companion Mobile Apps",
          description:
            "Extend your existing web platform to mobile with shared APIs, authentication, push notifications, and responsive layouts.",
        },
        {
          title: "Backend APIs & App Store Readiness",
          description:
            "Scalable Node.js/Firebase backends, real-time WebSocket updates, and clean builds ready for Google Play and Apple App Store submission.",
        },
      ]}
      technologies={[
        "React Native",
        "Flutter",
        "TypeScript",
        "Firebase",
        "SQLite",
        "Google Maps API",
        "Node.js",
        "Socket.io",
        "Razorpay",
        "Stripe",
      ]}
      projectNumbers={["06", "07", "10"]}
      faqs={[
        {
          question: "Should I choose React Native or Flutter for my mobile app?",
          answer:
            "If your team already uses React/TypeScript on the web, React Native lets you share logic and patterns easily. If you want highly custom UI animations and fast compiled performance, Flutter is an excellent choice. I build with both and recommend the best fit for your product.",
        },
        {
          question: "Can you build both the mobile app and the backend API?",
          answer:
            "Yes. I handle end-to-end delivery including the mobile frontend, Node.js/Firebase backend, database architecture, and admin web dashboard.",
        },
        {
          question: "Do you integrate Indian and international payment gateways?",
          answer:
            "Yes, I have experience integrating Razorpay for Indian businesses as well as Stripe for US, UK, and UAE clients.",
        },
      ]}
      relatedServices={[
        {
          title: "Full-Stack & SaaS Development",
          description: "Build the web dashboard and scalable backend powering your mobile app.",
          to: "/full-stack-development",
        },
        {
          title: "Website Development in Mumbai",
          description: "Launch a high-converting marketing site for your mobile app.",
          to: "/website-development-mumbai",
        },
        {
          title: "AI Automation & AI Agents",
          description: "Add smart AI assistants and automation to your mobile product.",
          to: "/ai-automation",
        },
      ]}
      ctaTitle="Planning an iOS or Android mobile app?"
      ctaSubtitle="Let's discuss your core features, target launch date, and the right cross-platform stack."
    />
  );
}
