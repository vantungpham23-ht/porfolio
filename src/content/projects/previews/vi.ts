import thumbnailComchua from "../../../assets/thumbnails/comchua.png";
import thumbnailTickduc from "../../../assets/thumbnails/tickduc.png";
import thumbnailZotro from "../../../assets/thumbnails/zotro.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Zotro",
    slug: "zotro",
    thumbnail: thumbnailZotro,
    description: "Ứng dụng quản lý phòng trọ — iOS & Android",
  },
  {
    title: "Cơm Nước Gì Chưa?",
    slug: "comchua",
    thumbnail: thumbnailComchua,
    description: "App gợi ý món ăn bằng AI",
  },
  {
    title: "Tích Công Đức",
    slug: "tickduc",
    thumbnail: thumbnailTickduc,
    description: "Trang web đồng hành tâm linh — Nuôi dưỡng tâm hồn",
  },
] as const satisfies ProjectPreview[];
