import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";
import JsonLd from "@/components/JsonLd";
import {
  buildSeoHead,
  personJsonLd,
  professionalServiceJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () =>
    buildSeoHead({
      title: "Sattva Doshi | Freelance Web Developer & AI Automation Engineer in Mumbai",
      description:
        "Sattva Doshi is a Full-Stack Developer in Mumbai specializing in website development, MERN Stack, mobile applications, SaaS platforms and AI automation.",
      path: "/",
    }),
});

function HomePage() {
  return (
    <>
      <JsonLd data={[personJsonLd(), websiteJsonLd(), professionalServiceJsonLd()]} />
      <Portfolio />
    </>
  );
}
