import type { ProjectContent } from "../../types";

export default {
  title: "Tích Công Đức",
  theme: "light",
  tags: ["html", "css", "javascript"],
  videoBorder: false,
  live: "https://github.com/tungphm/tickduc",
  description:
    `Tích Công Đức ist eine spirituelle Begleit-Website zur Achtsamkeit. Sie bietet einen ruhigen, minimalistischen digitalen Raum, inspiriert von buddhistischer Praxis — mit tiefgründigen Weisheitszitaten und einer Anleitung zur Pflege innerer Ruhe und täglicher Tugend.`,
  components: [
    {
      type: "list",
      props: {
        title: "Technologie-Stack",
        items: [
          "HTML5 — semantische Struktur und Barrierefreiheit",
          "CSS3 — benutzerdefiniertes Styling mit sanften Übergängen",
          "JavaScript — leichtgewichtige Interaktivität",
          "Google Fonts — schöne Typografie für vietnamesischen Text",
          "Cloudflare Pages — schnelle globale Auslieferung",
        ],
        size: "md",
      },
    },
    {
      type: "text",
      props: {
        title: "Die Geschichte",
        text: `In einer Welt voller Lärm und Ablenkungen bietet <strong>Tích Công Đức</strong> (Tugend kultivieren) eine ruhige Ecke im Internet. Inspiriert von buddhistischen Lehren erinnert es uns daran, dass dauerhafter Frieden aus täglicher Praxis kommt — nicht aus großen Gesten. Das Design spiegelt diese Philosophie wider: sauber, ungezwungen und tiefgründig durchdacht. Jede Seite lädt Sie ein, langsamer zu werden, tief zu atmen und sich wieder mit sich selbst zu verbinden.`,
      },
    },
    {
      type: "list",
      props: {
        title: "Funktionen",
        items: [
          "Kuratierte buddhistische Weisheitszitate zur täglichen Reflexion",
          "Schritt-für-Schritt Anleitung zur Achtsamkeits- und Tugendpflege",
          "Klares, ablenkungsfreies Leseerlebnis",
          "Vollständig responsiv — friedlich auf jeder Bildschirmgröße",
          "Vietnamesisch-zentriertes Design mit warmer, spiritueller Ästhetik",
        ],
        size: "md",
      },
    },
    {
      type: "webPreview",
      props: {
        url: "https://tickduc.pages.dev/",
        title: "Live-Demo",
      },
    },
  ],
} as const satisfies ProjectContent;
