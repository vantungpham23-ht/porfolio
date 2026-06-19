import type { ProjectContent } from "../../types";

export default {
  title: "QR Code Pro",
  theme: "dark",
  tags: ["react", "typescript", "html", "css"],
  videoBorder: false,
  live: "https://qrcodebytungpham.pages.dev/",
  description:
    "QR Code Pro is a free, powerful QR code generator that runs entirely in your browser. Create static QR codes for text, WiFi, email, phone, and contact cards — no data sent externally, complete privacy guaranteed.",
  components: [
    {
      type: "text",
      props: {
        title: "What is QR Code Pro?",
        text: "QR Code Pro is a privacy-first QR code generator that works completely in your browser. Generate QR codes for various purposes including plain text, WiFi networks, emails, phone numbers, and vCards — all without sending your data anywhere.",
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
          "React — modern UI framework",
          "TypeScript — type-safe development",
          "QRCode Library — reliable QR code generation",
          "CSS3 — beautiful, responsive styling",
          "Zero backend — 100% client-side processing",
        ],
        size: "md",
      },
    },
    {
      type: "list",
      props: {
        title: "Features",
        items: [
          "Text QR codes — encode any plain text",
          "WiFi QR codes — share network credentials instantly",
          "Email QR codes — pre-filled email with subject and body",
          "Phone QR codes — one-tap calling",
          "Contact card (vCard) QR codes — share full contact details",
          "Custom colors — personalize QR code appearance",
          "Download as PNG — save your QR codes locally",
          "Copy to clipboard — quick sharing functionality",
          "Privacy-focused — all processing done in-browser",
        ],
        size: "md",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode1.png",
        alt: "QR Code Pro interface",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode2.png",
        alt: "WiFi QR code generation",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode3.png",
        alt: "Email QR code generation",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode4.png",
        alt: "Contact card QR code",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode5.png",
        alt: "Custom color options",
      },
    },
  ],
} as const satisfies ProjectContent;
