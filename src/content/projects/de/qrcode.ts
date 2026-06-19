import type { ProjectContent } from "../../types";

export default {
  title: "QR Code Pro",
  theme: "dark",
  tags: ["react", "typescript", "html", "css"],
  videoBorder: false,
  live: "https://qrcodebytungpham.pages.dev/",
  description:
    "QR Code Pro ist ein kostenloser, leistungsstarker QR-Code-Generator, der vollständig in Ihrem Browser läuft. Erstellen Sie statische QR-Codes für Text, WiFi, E-Mail, Telefon und Visitenkarten — keine Daten werden nach außen gesendet, vollständige Privatsphäre garantiert.",
  components: [
    {
      type: "text",
      props: {
        title: "Was ist QR Code Pro?",
        text: "QR Code Pro ist ein QR-Code-Generator mit Fokus auf Datenschutz, der vollständig in Ihrem Browser läuft. Generieren Sie QR-Codes für verschiedene Zwecke, einschließlich Klartext, WLAN-Netzwerke, E-Mails, Telefonnummern und vCards — ohne Ihre Daten irgendwohin zu senden.",
      },
    },
    {
      type: "webPreview",
      props: {
        url: "https://qrcodebytungpham.pages.dev/",
        title: "QR Code Pro",
      },
    },
    {
      type: "list",
      props: {
        title: "Tech Stack",
        items: [
          "React — modernes UI-Framework",
          "TypeScript — typsichere Entwicklung",
          "QRCode-Bibliothek — zuverlässige QR-Code-Generierung",
          "CSS3 — schönes, responsives Styling",
          "Kein Backend — 100% clientseitige Verarbeitung",
        ],
        size: "md",
      },
    },
    {
      type: "list",
      props: {
        title: "Funktionen",
        items: [
          "Text-QR-Codes — beliebigen Text kodieren",
          "WiFi-QR-Codes — Netzwerkdaten sofort teilen",
          "E-Mail-QR-Codes — vorausgefüllte E-Mail mit Betreff und Text",
          "Telefon-QR-Codes — Anrufe mit einem Tippen",
          "Visitenkarten (vCard) QR-Codes — vollständige Kontaktdaten teilen",
          "Benutzerdefinierte Farben — QR-Code-Erscheinungsbild personalisieren",
          "Als PNG herunterladen — QR-Codes lokal speichern",
          "In Zwischenablage kopieren — schnelles Teilen",
          "Datenschutz — alle Verarbeitung im Browser",
        ],
        size: "md",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode1.png",
        alt: "QR Code Pro Oberfläche",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode2.png",
        alt: "WiFi QR-Code-Generierung",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode3.png",
        alt: "E-Mail QR-Code-Generierung",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode4.png",
        alt: "Visitenkarten QR-Code",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode5.png",
        alt: "Benutzerdefinierte Farboptionen",
      },
    },
  ],
} as const satisfies ProjectContent;
