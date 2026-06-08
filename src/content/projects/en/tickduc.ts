import type { ProjectContent } from "../../types";

export default {
  title: "Tích Công Đức",
  theme: "light",
  tags: ["html", "css", "javascript"],
  videoBorder: false,
  live: "https://github.com/tungphm/tickduc",
  description:
    `Tích Công Đức is a mindfulness and spiritual companion website. It offers a calm, minimalist digital space inspired by Buddhist practice — featuring reflective quotes and a guide to cultivate inner peace and daily virtue.`,
  components: [
    {
      type: "list",
      props: {
        title: "Tech Stack",
        items: [
          "HTML5 — semantic structure and accessibility",
          "CSS3 — custom styling with smooth transitions",
          "JavaScript — lightweight interactivity",
          "Google Fonts — beautiful typography for Vietnamese text",
          "Cloudflare Pages — fast global delivery",
        ],
        size: "md",
      },
    },
    {
      type: "text",
      props: {
        title: "The Story",
        text: `In a world of noise and distractions, <strong>Tích Công Đức</strong> (Cultivating Virtue) offers a quiet corner of the internet. Inspired by Buddhist teachings, it reminds us that lasting peace comes from daily practice — not grand gestures. The design reflects this philosophy: clean, unhurried, and deeply intentional. Each page invites you to slow down, breathe, and reconnect with yourself.`,
      },
    },
    {
      type: "list",
      props: {
        title: "Features",
        items: [
          "Curated Buddhist wisdom quotes for daily reflection",
          "Step-by-step mindfulness and virtue cultivation guide",
          "Clean, distraction-free reading experience",
          "Fully responsive — peaceful on any screen size",
          "Vietnamese-first design with warm, spiritual aesthetics",
        ],
        size: "md",
      },
    },
    {
      type: "webPreview",
      props: {
        url: "https://tickduc.pages.dev/",
        title: "Live Demo",
      },
    },
  ],
} as const satisfies ProjectContent;
