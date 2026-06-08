import type { ProjectContent } from "../../types";

export default {
  title: "Zotro",
  theme: "dark",
  tags: ["react", "typescript", "node"],
  videoBorder: false,
  live: "https://zotro.kvsoft.vn/",
  source: "https://github.com/tungphm/zotro",
  description:
    "Zotro ist eine effiziente Plattform zur Mietverwaltung für Vermieter und Mieter. Verfügbar auf iOS und Android, bietet es vollständige Lösungen für die Verwaltung von Mietobjekten, Mietinkasso, Vertragsverfolgung und Wartung — alles an einem Ort. Entwickelt mit React Native und Supabase.",
  components: [
    {
      type: "text",
      props: {
        title: "Was ist Zotro?",
        text: "Zotro vereinfacht den täglichen Betrieb von Vermietern, indem es alle wichtigen Werkzeuge — Mieterverwaltung, Mietinkasso, Vertragsverfolgung und Wartungsanfragen — in einer einzigen mobilen App zusammenführt. Ob Sie ein oder fünfzig Objekte verwalten, Zotro hält alles organisiert und von überall zugänglich.",
      },
    },
    {
      type: "list",
      props: {
        title: "Technologie-Stack",
        items: [
          "React Native — plattformübergreifende iOS- und Android-App",
          "Supabase — Echtzeit-Datensynchronisation und Authentifizierung",
          "React Navigation — sanfte Bildschirmübergänge",
          "Native iOS- & Android-Builds über Expo",
          "ESC/POS-Druck — Belege über Netzwerkdrucker",
        ],
        size: "md",
      },
    },
    {
      type: "list",
      props: {
        title: "Funktionen",
        items: [
          "Verwaltung von Mietobjekten und Zimmern mit detaillierten Infos",
          "Mieterprofile mit Vertragshistorie",
          "Mietzahlungsverfolgung mit Überfälligkeitswarnungen",
          "Wartungsanfrage-System mit Status-Updates",
          "Monatliche Strom- und Wasserzählerverfolgung",
          "Automatische Rechnungserstellung mit VietQR-Unterstützung",
          "Finanzberichte und Belegungsübersicht",
        ],
        size: "md",
      },
    },
    {
      type: "downloads",
      props: {
        googlePlay: "https://play.google.com/store/apps/details?id=vn.kvsoft.zotro",
        appStore: "https://apps.apple.com/us/app/zotro/id6752543560",
      },
    },
  ],
} as const satisfies ProjectContent;
