import type { ProjectContent } from "../../types";

export default {
  title: "Tích Công Đức",
  theme: "light",
  tags: ["html", "css", "javascript"],
  videoBorder: false,
  live: "https://github.com/tungphm/tickduc",
  description:
    `Tích Công Đức là trang web đồng hành tâm linh và chánh niệm. Mang đến không gian số tĩnh lặng, tối giản lấy cảm hứng từ thiền Phật giáo — với những lời răn dạy sâu sắc và hướng dẫn nuôi dưỡng sự an lạc nội tâm mỗi ngày.`,
  components: [
    {
      type: "list",
      props: {
        title: "Công Nghệ",
        items: [
          "HTML5 — cấu trúc ngữ nghĩa và khả năng tiếp cận",
          "CSS3 — style tùy chỉnh với hiệu ứng mượt mà",
          "JavaScript — tương tác nhẹ nhàng",
          "Google Fonts — kiểu chữ đẹp cho tiếng Việt",
          "Cloudflare Pages — phân phối toàn cầu nhanh chóng",
        ],
        size: "md",
      },
    },
    {
      type: "text",
      props: {
        title: "Câu Chuyện",
        text: `Trong thế giới đầy ồn ào và phiền não, <strong>Tích Công Đức</strong> mang đến một góc tĩnh lặng trên internet. Lấy cảm hứng từ lời Phật dạy, trang web nhắc nhở rằng sự an lạc bền vững đến từ sự thực hành hàng ngày — không phải những hành động lớn lao. Thiết kế phản ánh triết lý này: sạch sẽ, không vội vàng, và có chủ đích sâu sắc. Mỗi trang mời gọi bạn chậm lại, thở, và kết nối lại với chính mình.`,
      },
    },
    {
      type: "list",
      props: {
        title: "Tính Năng",
        items: [
          "Những lời răn dạy Phật giáo được tuyển chọn để suy ngẫm hàng ngày",
          "Hướng dẫn nuôi dưỡng tâm hồn từng bước rõ ràng",
          "Trải nghiệm đọc sạch sẽ, không gây phân tâm",
          "Responsive hoàn toàn — bình yên trên mọi kích thước màn hình",
          "Thiết kế ưu tiên tiếng Việt với thẩm mỹ tâm linh ấm áp",
        ],
        size: "md",
      },
    },
    {
      type: "webPreview",
      props: {
        url: "https://tickduc.pages.dev/",
        title: "Trải Nghiệm Trực Tiếp",
      },
    },
  ],
} as const satisfies ProjectContent;
