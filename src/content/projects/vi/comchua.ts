import type { ProjectContent } from "../../types";

export default {
  title: "Cơm Nước Gì Chưa?",
  theme: "light",
  tags: ["react", "typescript", "vite"],
  videoBorder: false,
  live: "https://github.com/tungphm/comchua",
  description:
    `Cơm Nước Gì Chưa? là ứng dụng web gợi ý món ăn bằng AI, giúp người dùng quyết định nấu món gì dựa trên khẩu vị và số lượng người ăn. Xây dựng bằng React, TypeScript và được cung cấp sức mạnh bởi Groq AI + Llama 3.3.`,
  components: [
    {
      type: "list",
      props: {
        title: "Công Nghệ",
        items: [
          "React 18 + TypeScript — kiến trúc UI dựa trên component",
          "Vite — phát triển nhanh và build tối ưu",
          "Groq AI + Llama 3.3 — gợi ý món ăn tức thì, dí dỏm",
          "CSS Modules — style được phạm vi, dễ bảo trì",
          "Cloudflare Pages — triển khai dễ dàng",
        ],
        size: "md",
      },
    },
    {
      type: "text",
      props: {
        title: "Câu Chuyện",
        text: `Mỗi ngày, câu hỏi "Nấu món gì?" khiến hàng triệu người mệt mỏi khi phải quyết định. Đứng trước tủ lạnh, lướt qua vô số trang công thức, hoặc đành đặt đồ ăn mang về. <strong>Cơm Nước Gì Chưa?</strong> giải quyết điều này bằng một tương tác đơn giản, dễ thương — chỉ cần chọn khẩu vị và số người, AI sẽ gợi ý món ăn phù hợp trong vài giây. Ứng dụng phản ánh văn hóa ẩm thực Việt Nam: ấm áp, gần gũi và luôn ngon miệng.`,
      },
    },
    {
      type: "list",
      props: {
        title: "Tính Năng",
        items: [
          "Chọn số người bạn nấu cho (1 đến 10+)",
          "Chọn khẩu vị: Tiết kiệm, Bình thường, hoặc Sang chảnh",
          "AI gợi ý món ăn phù hợp kèm lý do chi tiết",
          "Responsive hoàn toàn — hoạt động tốt trên desktop và mobile",
          "Thiết kế tối giản, ngon miệng với hơi ấm Việt Nam",
        ],
        size: "md",
      },
    },
    {
      type: "webPreview",
      props: {
        url: "https://comchua.pages.dev/",
        title: "Trải Nghiệm Trực Tiếp",
      },
    },
  ],
} as const satisfies ProjectContent;
