import thumbnailComchua from "../../../assets/thumbnails/comchua.png";
import thumbnailTickduc from "../../../assets/thumbnails/tickduc.png";
import thumbnailZotro from "../../../assets/thumbnails/zotro.webp";
import thumbnailQrcode from "../../../assets/thumbnails/qrcode1.png";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "QR Code Pro",
    slug: "qrcode",
    thumbnail: thumbnailQrcode,
    description: "Kostenloser QR-Code-Generator — Text, WiFi, E-Mail, Telefon & vCard",
  },
  {
    title: "Zotro",
    slug: "zotro",
    thumbnail: thumbnailZotro,
    description: "App zur Verwaltung von Mietobjekten",
  },
  {
    title: "Cơm Nước Gì Chưa?",
    slug: "comchua",
    thumbnail: thumbnailComchua,
    description: "KI-gestützte Essensempfehlungs-App",
  },
  {
    title: "Tích Công Đức",
    slug: "tickduc",
    thumbnail: thumbnailTickduc,
    description: "Webseite für Achtsamkeit und spirituelle Begleitung",
  },
] as const satisfies ProjectPreview[];
