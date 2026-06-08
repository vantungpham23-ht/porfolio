import type { ProjectContent } from "../../types";

export default {
  title: "Cơm Nước Gì Chưa?",
  theme: "light",
  tags: ["react", "typescript", "vite"],
  videoBorder: false,
  live: "https://github.com/tungphm/comchua",
  description:
    `Cơm Nước Gì Chưa? ist eine KI-gestützte Web-App zur Essensempfehlung, die Benutzern hilft zu entscheiden, was sie kochen möchten. Entwickelt mit React, TypeScript und angetrieben von Groq AI + Llama 3.3.`,
  components: [
    {
      type: "list",
      props: {
        title: "Technologie-Stack",
        items: [
          "React 18 + TypeScript — komponentenbasierte UI-Architektur",
          "Vite — schnelle Entwicklung und optimierte Builds",
          "Groq AI + Llama 3.3 — sofortige, witze-reiche Gerichtempfehlungen",
          "CSS Modules — scoped, wartbare Styling",
          "Cloudflare Pages — nahtloses Deployment",
        ],
        size: "md",
      },
    },
    {
      type: "text",
      props: {
        title: "Die Geschichte",
        text: `Jeden Tag erzeugt die Frage "Was soll ich kochen?" Entscheidungsstress für Millionen von Menschen. Vor dem Kühlschrank stehen, durch endlos viele Rezeptseiten scrollen oder einfach Fastfood bestellen. <strong>Cơm Nước Gì Chưa?</strong> löst dies mit einer einfachen, charmanten Interaktion — wählen Sie einfach Ihren Appetit und die Gruppengröße, und KI liefert in Sekunden personalisierte Gerichtempfehlungen. Die App spiegelt die vietnamesische Esskultur wider: warm, einladend und immer köstlich.`,
      },
    },
    {
      type: "list",
      props: {
        title: "Funktionen",
        items: [
          "Wählen Sie, für wie viele Personen Sie kochen (1 bis 10+)",
          "Wählen Sie Ihren Appetit: Sparsam, Normal oder Gourmethaft",
          "KI schlägt sofort ein passendes Gericht mit Begründung vor",
          "Vollständig responsiv — funktioniert auf Desktop und Mobil",
          "Minimalistisches, appetitanregendes Design mit vietnamesischer Wärme",
        ],
        size: "md",
      },
    },
    {
      type: "webPreview",
      props: {
        url: "https://comchua.pages.dev/",
        title: "Live-Demo",
      },
    },
  ],
} as const satisfies ProjectContent;
