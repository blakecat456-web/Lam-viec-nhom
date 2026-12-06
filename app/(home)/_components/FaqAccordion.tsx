"use client";

import { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    id: "beginner",
    question: "Người mới bắt đầu có thể áp dụng Vibe Code không?",
    answer:
      "Hoàn toàn có thể. Vibe Code giúp bạn tập trung vào luồng sản phẩm và mô tả yêu cầu bằng tiếng Việt rõ ràng. Tuy nhiên, hiểu các khái niệm cơ bản như thư mục, component, lỗi terminal và cách chạy localhost sẽ giúp bạn kiểm soát chất lượng tốt hơn rất nhiều.",
  },
  {
    id: "agents-md",
    question: "Tại sao nên có file AGENTS.md trong dự án nhóm?",
    answer:
      "File AGENTS.md đóng vai trò như bản quy ước chung giữa các thành viên và AI: quy định thư mục nào được sửa, dùng font/màu gì và không được cài thêm thư viện ngoài ý muốn. Nhờ đó cả nhóm làm việc đồng bộ và ít xung đột code hơn.",
  },
  {
    id: "avoid-bugs",
    question: "Làm sao để AI không sửa nhầm sang phần code đang chạy ổn?",
    answer:
      "Hãy chia nhỏ yêu cầu theo từng trang hoặc từng component, nêu rõ đường dẫn file cần làm việc và liệt kê những file cần giữ nguyên. Sau mỗi lần AI sửa, hãy kiểm tra lại trên trình duyệt ngay.",
  },
  {
    id: "production",
    question: "Code tạo bằng Vibe Code có dùng được cho sản phẩm thật không?",
    answer:
      "Có, nếu bạn tuân thủ quy trình kiểm thử, rà soát bảo mật, tách component hợp lý và không bỏ qua các cảnh báo build/lint. AI tăng tốc quá trình triển khai, còn tư duy kiểm định của bạn quyết định độ tin cậy của sản phẩm.",
  },
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  return (
    <div className="space-y-3">
      {faqItems.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50"
            >
              <span className="text-base font-semibold text-slate-900">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-sm font-bold text-primary"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
