import thumbnailComchua from "../../../assets/thumbnails/comchua.png";
import thumbnailTickduc from "../../../assets/thumbnails/tickduc.png";
import thumbnailZotro from "../../../assets/thumbnails/zotro.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Zotro",
    slug: "zotro",
    thumbnail: thumbnailZotro,
    description: "Rental management platform — iOS & Android",
  },
  {
    title: "Cơm Nước Gì Chưa?",
    slug: "comchua",
    thumbnail: thumbnailComchua,
    description: "AI-powered food recommendation app",
  },
  {
    title: "Tích Công Đức",
    slug: "tickduc",
    thumbnail: thumbnailTickduc,
    description: "Mindfulness & spiritual companion website",
  },
] as const satisfies ProjectPreview[];
