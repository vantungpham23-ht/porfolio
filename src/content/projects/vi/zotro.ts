import type { ProjectContent } from "../../types";

export default {
  title: "Zotro",
  theme: "dark",
  tags: ["react", "typescript", "node"],
  videoBorder: false,
  live: "https://zotro.kvsoft.vn/",
  source: "https://github.com/tungphm/zotro",
  description:
    "Zotro là nền tảng quản lý phòng trọ hiệu quả dành cho chủ nhà và người thuê. Có mặt trên iOS và Android, mang đến giải pháp toàn diện để quản lý phòng trọ, thu tiền, theo dõi hợp đồng và xử lý bảo trì — tất cả trong một ứng dụng. Xây dựng bằng React Native và Supabase.",
  components: [
    {
      type: "text",
      props: {
        title: "Zotro là gì?",
        text: "Zotro đơn giản hóa công việc hàng ngày của chủ nhà bằng cách tập hợp mọi công cụ thiết yếu — quản lý người thuê, thu tiền, theo dõi hợp đồng và xử lý bảo trì — vào một ứng dụng di động duy nhất. Dù bạn quản lý một hay năm mươi phòng trọ, Zotro giúp mọi thứ ngăn nắp và dễ tiếp cận ở bất kỳ đâu.",
      },
    },
    {
      type: "list",
      props: {
        title: "Công Nghệ",
        items: [
          "React Native — ứng dụng đa nền tảng iOS và Android",
          "Supabase — đồng bộ dữ liệu thời gian thực và xác thực",
          "React Navigation — chuyển màn hình mượt mà",
          "Build native iOS & Android qua Expo",
          "In ấn ESC/POS — hóa đơn qua máy in mạng",
        ],
        size: "md",
      },
    },
    {
      type: "list",
      props: {
        title: "Tính Năng",
        items: [
          "Quản lý phòng trọ và thông tin chi tiết từng phòng",
          "Hồ sơ người thuê kèm lịch sử hợp đồng",
          "Theo dõi thanh toán tiền thuê với cảnh báo quá hạn",
          "Hệ thống yêu cầu bảo trì với cập nhật trạng thái",
          "Theo dõi công tơ điện & nước hàng tháng",
          "Tạo hóa đơn tự động hỗ trợ VietQR",
          "Báo cáo tài chính và tổng quan tỷ lệ phòng trống",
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
