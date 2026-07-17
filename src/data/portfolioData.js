import { FolderTree, Search, MessageSquare, Users, PenTool, ShieldCheck, Languages } from 'lucide-react';

export const portfolioData = {
  student: {
    name: "Nguyễn Nhật Thăng",
    id: "K59",
    major: "Ngôn ngữ và Văn hóa Anh",
    university: "Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội (ULIS - VNU)",
    bio: "Portfolio học tập ghi lại quá trình ứng dụng công nghệ số và AI trong việc tổ chức tài liệu, tìm kiếm thông tin, trình bày sản phẩm học thuật và khám phá văn hóa Anh.",
    skills: ["English Language", "English Culture", "Digital Literacy", "AI-assisted Learning", "Academic Research", "Intercultural Communication"],
    hobbies: ["Nghe nhạc", "Nấu ăn"],
    learningGoals: [
      "Đạt IELTS 8.0, HSK 3",
      "Kỹ năng giao tiếp tốt",
      "Đạt học bổng khuyến khích học tập vào các kỳ học tiếp theo"
    ],
    orientation: "Trong tương lai, em mong muốn xây dựng sự nghiệp trong môi trường quốc tế, nơi tiếng Anh không chỉ là phương tiện giao tiếp mà còn là công cụ để kết nối văn hóa, thúc đẩy hợp tác và tạo ra cơ hội phát triển. Em không giới hạn bản thân trong những công việc gắn liền với chuyên ngành ngôn ngữ mà mong muốn mở rộng sang các lĩnh vực như marketing, truyền thông, nhân sự hoặc quản lý dự án quốc tế. Em tin rằng lợi thế của sinh viên Ngôn ngữ Anh không chỉ nằm ở khả năng sử dụng ngoại ngữ mà còn ở tư duy linh hoạt, kỹ năng giao tiếp và khả năng làm việc hiệu quả với những con người đến từ nhiều nền văn hóa khác nhau. Bằng việc không ngừng học hỏi và tích lũy kinh nghiệm thực tế, em hy vọng sẽ trở thành một nhân sự có năng lực chuyên môn, tư duy toàn cầu và khả năng thích ứng với những thay đổi của thị trường lao động."
  },
  overview: [
    { id: 1, title: "Quản lý dữ liệu", desc: "Máy tính, tệp và thư mục", icon: FolderTree },
    { id: 2, title: "Khai thác thông tin", desc: "Tìm kiếm & đánh giá dữ liệu", icon: Search },
    { id: 3, title: "Tư duy AI", desc: "Prompt engineering hiệu quả", icon: MessageSquare },
    { id: 4, title: "Hợp tác trực tuyến", desc: "Làm việc nhóm trong môi trường số", icon: Users },
    { id: 5, title: "Sáng tạo nội dung", desc: "Tạo sản phẩm số với AI", icon: PenTool },
    { id: 6, title: "Liêm chính học thuật", desc: "An toàn số & AI có trách nhiệm", icon: ShieldCheck },
    { id: 7, title: "AI trong học tập ngôn ngữ", desc: "Ứng dụng AI có chọn lọc và trách nhiệm", icon: Languages },
  ],
  projects: [
    {
      id: 1,
      title: "Bài 1: Máy tính và quản lý tệp/thư mục",
      chapter: "Chương 1 & 2",
      shortDesc: "Tổ chức không gian làm việc số và thiết lập quy tắc quản lý dữ liệu cá nhân.",
      skills: ["Quản lý hệ điều hành", "Tổ chức dữ liệu", "Lưu trữ đám mây"],
      target: "Trình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập.",
      process: "Phân tích nhu cầu lưu trữ học tập, thiết lập cây thư mục theo môn học/kỳ học. Áp dụng quy tắc đặt tên file không dấu, dùng gạch dưới để dễ dàng tìm kiếm. Đồng bộ hóa với Google Drive.",
      evidenceImg: "/images/Bài 1.png",
      driveLink: "https://drive.google.com/drive/folders/1fU48km7g0if_-4UPNqep2M_BI_IOL7dr",
      report: "/docs/Bài 1.pdf",
      status: "Hoàn thành"
    },
    {
      id: 2,
      title: "Bài 2: Khai thác dữ liệu và đánh giá thông tin",
      chapter: "Chương 2",
      shortDesc: "Áp dụng toán tử tìm kiếm nâng cao và đánh giá nguồn tin học thuật.",
      skills: ["Toán tử tìm kiếm", "Đánh giá CRAAP", "Phân tích tin giả"],
      target: "Trình bày kết quả tìm kiếm học thuật bằng các toán tử nâng cao và bảng đánh giá nguồn tin.",
      process: "Sử dụng Google Scholar kết hợp các toán tử (AND, OR, filetype:pdf) để tìm tài liệu về thiết kế vi mạch. Lọc và đánh giá 3 nguồn tài liệu dựa trên 5 tiêu chí CRAAP (Độ mới, Mức độ phù hợp, Thẩm quyền, Độ chính xác, Mục đích).",
      evidenceImg: "/images/Bài 2.png",
      driveLink: "https://drive.google.com/drive/folders/1fU48km7g0if_-4UPNqep2M_BI_IOL7dr",
      report: "/docs/Bài 2.pdf",
      status: "Hoàn thành"
    },
    {
      id: 3,
      title: "Bài 3: Viết prompt hiệu quả và sử dụng AI",
      chapter: "Chương 3",
      shortDesc: "Kỹ thuật giao tiếp với mô hình ngôn ngữ lớn (LLMs).",
      skills: ["Prompt Engineering", "Tư duy phân tích", "Sử dụng GenAI"],
      target: "So sánh giữa Prompt ban đầu và Prompt cải tiến cùng kết quả đầu ra từ AI.",
      process: "Thiết lập cấu trúc prompt bao gồm: Vai trò (Role), Ngữ cảnh (Context), Nhiệm vụ (Task) và Định dạng đầu ra (Format). Thử nghiệm nhờ AI giải thích một khái niệm vật lý bán dẫn và so sánh kết quả trước/sau khi tối ưu prompt.",
      evidenceImg: "/images/Bài 3.png",
      driveLink: "https://drive.google.com/drive/folders/1fU48km7g0if_-4UPNqep2M_BI_IOL7dr",
      report: "/docs/Bài 3.pdf",
      status: "Hoàn thành"
    },
    {
      id: 4,
      title: "Bài 4: Hợp tác trực tuyến trong môi trường số",
      chapter: "Chương 4",
      shortDesc: "Sử dụng các nền tảng số để quản lý dự án và làm việc nhóm.",
      skills: ["Quản lý dự án", "Giao tiếp số", "Công cụ hợp tác (Google Workspace/Notion)"],
      target: "Trình bày minh chứng về việc sử dụng công cụ quản lý dự án nhóm và cách phối hợp.",
      process: "Thiết lập không gian làm việc chung. Phân chia task rõ ràng, đặt deadline và theo dõi tiến độ qua bảng Kanban. Tổ chức họp nhóm qua Google Meet và ghi biên bản họp trực tuyến.",
      evidenceImg: "/images/Bài 4.png",
      driveLink: "https://drive.google.com/drive/folders/1fU48km7g0if_-4UPNqep2M_BI_IOL7dr",
      report: "/docs/Bài 4.pdf",
      status: "Hoàn thành"
    },
    {
      id: 5,
      title: "Bài 5: Sáng tạo nội dung số với AI",
      chapter: "Chương 5",
      shortDesc: "Tạo ra các sản phẩm truyền thông số có sự hỗ trợ của Trí tuệ nhân tạo.",
      skills: ["Thiết kế số", "Tạo sinh hình ảnh/văn bản", "Công cụ thiết kế AI"],
      target: "Trưng bày sản phẩm nội dung số hoàn thiện được hỗ trợ bởi AI.",
      process: "Lên ý tưởng kịch bản bằng Gemini Pro. Sử dụng các công cụ tạo sinh (Midjourney/D-ALL E hoặc Canva AI) để thiết kế hình ảnh minh họa cho một bài thuyết trình về công nghệ. Tinh chỉnh thiết kế thủ công để đạt độ hoàn thiện cao.",
      evidenceImg: "/images/Bài 5.png",
      driveLink: "https://drive.google.com/drive/folders/1fU48km7g0if_-4UPNqep2M_BI_IOL7dr",
      report: "/docs/Bài 5.pdf",
      status: "Hoàn thành"
    },
    {
      id: 6,
      title: "Bài 6: An toàn số, liêm chính học thuật và AI có trách nhiệm",
      chapter: "Chương 6",
      shortDesc: "Hiểu và áp dụng các quy tắc đạo đức khi sử dụng công nghệ và AI.",
      skills: ["Bảo mật thông tin", "Trích dẫn tài liệu", "Đạo đức AI"],
      target: "Trình bày bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên các nghiên cứu.",
      process: "Nghiên cứu các quy định về đạo văn và liêm chính. Đúc kết bộ 5 nguyên tắc cá nhân: Luôn kiểm chứng thông tin do AI tạo ra, minh bạch công cụ sử dụng, không dùng AI để thi hộ/làm hộ 100%, bảo vệ dữ liệu cá nhân khi chat với AI, và tôn trọng bản quyền.",
      evidenceImg: "/images/Bài 6.png",
      driveLink: "https://drive.google.com/drive/folders/1fU48km7g0if_-4UPNqep2M_BI_IOL7dr",
      report: "/docs/Bài 6.pdf",
      status: "Hoàn thành"
    }
  ],
  rubric: [
    { criteria: "Thiết kế và cấu trúc Portfolio", excellent: "Chuyên nghiệp, sáng tạo, điều hướng tốt, UI/UX hiện đại.", status: "Hoàn thiện 90%", action: "Bổ sung ảnh minh họa thực tế" },
    { criteria: "Bài 1: Quản lý tệp/thư mục", excellent: "Cấu trúc tối ưu, quy tắc đặt tên rõ ràng, minh họa sắc nét.", status: "Chưa có ảnh", action: "Chụp ảnh màn hình Drive/Máy tính" },
    { criteria: "Bài 2: Tìm kiếm & Đánh giá", excellent: "Bảng đánh giá CRAAP chi tiết, dùng toán tử nâng cao hiệu quả.", status: "Đang viết báo cáo", action: "Hoàn thiện file PDF báo cáo CRAAP" },
    { criteria: "Bài 3: Viết Prompt hiệu quả", excellent: "So sánh rõ ràng trước/sau, phân tích lỗi và cải tiến sâu sắc.", status: "Thiếu dữ liệu", action: "Chụp ảnh màn hình đoạn chat với AI" },
    { criteria: "Bài 4: Hợp tác trực tuyến", excellent: "Minh chứng rõ việc chia task, họp nhóm và quản lý tiến độ.", status: "Thiếu dữ liệu", action: "Chụp ảnh Trello/Notion nhóm" },
    { criteria: "Bài 5: Sáng tạo nội dung với AI", excellent: "Sản phẩm đẹp, sáng tạo, trích dẫn rõ phần nào dùng AI.", status: "Chưa có sản phẩm", action: "Upload video/hình ảnh hoàn thiện" },
    { criteria: "Bài 6: AI có trách nhiệm", excellent: "Bộ nguyên tắc cá nhân chặt chẽ, tư duy phản biện cao.", status: "Đang soạn thảo", action: "Viết chi tiết bộ 5 nguyên tắc ra Word" },
  ]
};
