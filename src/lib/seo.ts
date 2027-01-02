export const SITE_URL = "https://sattvadoshi.dev";
export const SITE_NAME = "Sattva Doshi";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const CONTACT_EMAIL = "hello@sattvadoshi.dev";

export const SOCIAL_PROFILES = [
  "https://github.com/SattvaDoshi",
  "https://www.linkedin.com/in/sattva-doshi/",
  "https://x.com/Sattva_Doshi",
  "https://www.instagram.com/__sattva__10/",
] as const;

export interface SeoMetaOptions {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article" | "profile";
  image?: string;
}

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function buildSeoHead({
  title,
  description,
  path,
  ogType = "website",
  image = DEFAULT_OG_IMAGE,
}: SeoMetaOptions) {
  const url = buildCanonicalUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: SITE_NAME },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: image },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Sattva_Doshi" },
      { name: "twitter:creator", content: "@Sattva_Doshi" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sattva Doshi",
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    email: `mailto:${CONTACT_EMAIL}`,
    jobTitle: "Full-Stack Developer & AI Automation Engineer",
    description:
      "Freelance Full-Stack Developer and AI Automation Developer based in Mumbai, Maharashtra, India, building websites, MERN Stack and Next.js applications, SaaS platforms, mobile apps, and AI agents for Indian and international clients.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [...SOCIAL_PROFILES],
    knowsAbout: [
      "Website Development",
      "Full-Stack Web Development",
      "MERN Stack",
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "AI Automation",
      "AI Agent Development",
      "Mobile App Development",
      "SaaS Application Development",
      "AWS",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sattva Doshi",
    url: `${SITE_URL}/`,
    description:
      "Portfolio and services of Sattva Doshi, Freelance Full-Stack Developer and AI Automation Engineer in Mumbai, India.",
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: "Sattva Doshi",
      url: SITE_URL,
    },
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Sattva Doshi — Web Development & AI Automation",
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    email: CONTACT_EMAIL,
    description:
      "Freelance website development, full-stack MERN & Next.js engineering, mobile app development, SaaS platforms, and AI automation services based in Mumbai, India.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    founder: {
      "@type": "Person",
      name: "Sattva Doshi",
      url: SITE_URL,
    },
    sameAs: [...SOCIAL_PROFILES],
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: buildCanonicalUrl(path),
    provider: {
      "@type": "Person",
      name: "Sattva Doshi",
      url: SITE_URL,
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };
}

export function faqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) {
  const url = buildCanonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: DEFAULT_OG_IMAGE,
    datePublished,
    dateModified: dateModified ?? datePublished,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: "Sattva Doshi",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "Sattva Doshi",
      url: SITE_URL,
    },
  };
}
