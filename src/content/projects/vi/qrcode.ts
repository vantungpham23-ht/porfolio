import type { ProjectContent } from "../../types";

export default {
  title: "QR Code Pro",
  theme: "dark",
  tags: ["react", "typescript", "html", "css"],
  videoBorder: false,
  live: "https://qrcodebytungpham.pages.dev/",
  description:
    "QR Code Pro là công cụ tạo mã QR miễn phí, mạnh mẽ, chạy hoàn toàn trong trình duyệt. Tạo mã QR tĩnh cho văn bản, WiFi, email, điện thoại và danh thiếp — không gửi dữ liệu ra bên ngoài, đảm bảo quyền riêng tư tuyệt đối.",
  components: [
    {
      type: "text",
      props: {
        title: "QR Code Pro là gì?",
        text: "QR Code Pro là công cụ tạo mã QR ưu tiên quyền riêng tư, hoạt động hoàn toàn trong trình duyệt. Tạo mã QR cho nhiều mục đích khác nhau bao gồm văn bản thuần, mạng WiFi, email, số điện thoại và danh thiếp vCard — tất cả mà không gửi dữ liệu của bạn đi bất kỳ đâu.",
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
        title: "Công Nghệ",
        items: [
          "React — framework UI hiện đại",
          "TypeScript — phát triển an toàn về kiểu",
          "Thư viện QRCode — tạo mã QR đáng tin cậy",
          "CSS3 — thiết kế đẹp, responsive",
          "Không backend — xử lý 100% phía client",
        ],
        size: "md",
      },
    },
    {
      type: "list",
      props: {
        title: "Tính Năng",
        items: [
          "Mã QR văn bản — mã hóa bất kỳ văn bản nào",
          "Mã QR WiFi — chia sẻ thông tin mạng tức thì",
          "Mã QR Email — email được điền sẵn với tiêu đề và nội dung",
          "Mã QR điện thoại — gọi chỉ bằng một chạm",
          "Mã QR danh thiếp (vCard) — chia sẻ thông tin liên hệ đầy đủ",
          "Tùy chỉnh màu sắc — cá nhân hóa giao diện mã QR",
          "Tải PNG — lưu mã QR về máy",
          "Sao chép — chức năng chia sẻ nhanh",
          "Bảo mật — tất cả xử lý được thực hiện trong trình duyệt",
        ],
        size: "md",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode1.png",
        alt: "Giao diện QR Code Pro",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode2.png",
        alt: "Tạo mã QR WiFi",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode3.png",
        alt: "Tạo mã QR Email",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode4.png",
        alt: "Mã QR danh thiếp liên hệ",
      },
    },
    {
      type: "moodboard",
      props: {
        src: "/src/assets/thumbnails/qrcode5.png",
        alt: "Tùy chọn màu sắc tùy chỉnh",
      },
    },
  ],
} as const satisfies ProjectContent;
