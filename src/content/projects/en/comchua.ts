import type { ProjectContent } from "../../types";

export default {
  title: "Cơm Nước Gì Chưa?",
  theme: "light",
  tags: ["react", "typescript", "vite"],
  videoBorder: false,
  live: "https://github.com/tungphm/comchua",
  description:
    `Cơm Nước Gì Chưa? is an AI-powered food recommendation web app that helps users decide what to cook based on appetite and group size. Built with React, TypeScript, and powered by Groq AI + Llama 3.3.`,
  components: [
    {
      type: "list",
      props: {
        title: "Tech Stack",
        items: [
          "React 18 + TypeScript — component-based UI architecture",
          "Vite — fast development and optimized builds",
          "Groq AI + Llama 3.3 — instant, witty dish recommendations",
          "CSS Modules — scoped, maintainable styling",
          "Cloudflare Pages — seamless deployment",
        ],
        size: "md",
      },
    },
    {
      type: "text",
      props: {
        title: "The Story",
        text: `Every day, the question "What should I cook?" creates decision fatigue for millions of people. Standing in front of the fridge, scrolling through endless recipe sites, or just giving up and ordering takeout. <strong>Cơm Nước Gì Chưa?</strong> solves this with a simple, delightful interaction — just pick your appetite level and group size, and AI delivers a personalized dish suggestion in seconds. The app reflects Vietnamese food culture: warm, approachable, and always delicious.`,
      },
    },
    {
      type: "list",
      props: {
        title: "Features",
        items: [
          "Select how many people you're cooking for (1 to 10+)",
          "Choose your mood: Budget, Normal, or Gourmet",
          "AI instantly suggests a fitting dish with reasoning",
          "Fully responsive — works beautifully on desktop and mobile",
          "Minimalist, appetizing design with Vietnamese warmth",
        ],
        size: "md",
      },
    },
    {
      type: "webPreview",
      props: {
        url: "https://comchua.pages.dev/",
        title: "Live Demo",
      },
    },
  ],
} as const satisfies ProjectContent;
