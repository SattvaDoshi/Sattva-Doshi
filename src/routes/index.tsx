import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Sattva Doshi — Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Sattva Doshi, a full-stack developer from Mumbai building digital products with React, Node.js and AWS.",
      },
    ],
  }),
});
