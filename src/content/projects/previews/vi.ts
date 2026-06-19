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
    description: "Công cụ tạo mã QR miễn phí — văn bản, WiFi, email, điện thoại & danh thiếp",
  },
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
