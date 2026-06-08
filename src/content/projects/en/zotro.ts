import type { ProjectContent } from "../../types";

export default {
  title: "Zotro",
  theme: "dark",
  tags: ["react", "typescript", "node"],
  videoBorder: false,
  live: "https://zotro.kvsoft.vn/",
  source: "https://github.com/tungphm/zotro",
  description:
    "Zotro is an efficient rental management platform for landlords and tenants. Available on iOS and Android, offering complete solutions for managing rental properties, collecting rent, tracking contracts, and handling maintenance — all in one place. Built with React Native and Supabase.",
  components: [
    {
      type: "text",
      props: {
        title: "What is Zotro?",
        text: "Zotro simplifies daily operations for landlords by bringing every essential tool — tenant management, rent collection, contract tracking, and maintenance requests — into a single mobile app. Whether you manage one property or fifty, Zotro keeps everything organized and accessible from anywhere.",
      },
    },
    {
      type: "list",
      props: {
        title: "Tech Stack",
        items: [
          "React Native — cross-platform iOS and Android app",
          "Supabase — real-time data sync and authentication",
          "React Navigation — smooth screen transitions",
          "Native iOS & Android builds via Expo",
          "ESC/POS printing — bill receipts via network printer",
        ],
        size: "md",
      },
    },
    {
      type: "list",
      props: {
        title: "Features",
        items: [
          "Property & room management with detailed info",
          "Tenant profiles with contract history",
          "Rent payment tracking with overdue alerts",
          "Maintenance request system with status updates",
          "Monthly electricity & water meter tracking",
          "Automatic bill generation with VietQR support",
          "Financial reports and occupancy overview",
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
