"use client";

import { useState } from "react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";

type PromptCategory =
  | "Tất cả"
  | "Khởi tạo"
  | "UI/UX"
  | "Sửa lỗi"
  | "Tối ưu";

interface PromptTemplate {
  id: string;
  category: Exclude<PromptCategory, "Tất cả">;
  title: string;
  useCase: string;
  prompt: string;
}

const categories: PromptCategory[] = [
  "Tất cả",
  "Khởi tạo",
  "UI/UX",
  "Sửa lỗi",
  "Tối ưu",
];

const promptTemplates: PromptTemplate[] = [
  {
    id: "init-context",
    category: "Khởi tạo",
    title: "Thiết lập ngữ cảnh & Phạm vi dự án",
    useCase: "Dùng ở lượt chat đầu tiên để AI hiểu cấu trúc code và quy tắc dự án.",
    prompt:
      "Hãy đọc cấu trúc thư mục hiện tại và file AGENTS.md. Tôi muốn xây dựng trang [Tên trang] bằng tiếng Việt, tái sử dụng Button/Card/Section trong components/shared và giữ nguyên màu sắc đã khai báo. Trước khi viết code, hãy đề xuất bố cục các section chính.",
  },
  {
    id: "ui-landing",
    category: "UI/UX",
    title: "Thiết kế giao diện Landing Page chuyên nghiệp",
    useCase: "Dùng khi cần dựng trang chủ hoặc trang giới thiệu có phân cấp rõ ràng.",
    prompt:
      "Thiết kế lại giao diện cho [Đường dẫn trang] theo chủ đề [Chủ đề]. Bao gồm: Hero có CTA rõ ràng, lưới 3 thẻ giá trị cốt lõi, phần hướng dẫn tương tác từng bước và khối FAQ. Đảm bảo hiển thị tốt trên cả mobile và desktop, không dùng chữ giả.",
  },
  {
    id: "debug-error",
    category: "Sửa lỗi",
    title: "Chẩn đoán và xử lý lỗi từ log thực tế",
    useCase: "Dùng khi website báo lỗi 500, lỗi build hoặc sai hành vi giao diện.",
    prompt:
      "Khi mở [URL/tính năng], tôi gặp lỗi sau: [Dán nguyên văn log lỗi hoặc mô tả ảnh]. Hãy kiểm tra nguyên nhân gốc rễ, giải thích ngắn gọn bằng tiếng Việt và đề xuất cách sửa an toàn mà không làm hỏng các phần đang chạy tốt.",
  },
  {
    id: "refactor-clean",
    category: "Tối ưu",
    title: "Rà soát chất lượng & Tối ưu trải nghiệm",
    useCase: "Dùng sau khi hoàn thiện tính năng để code gọn gàng và dễ bảo trì hơn.",
    prompt:
      "Hãy rà soát lại các file vừa tạo trong [Thư mục]. Kiểm tra: (1) Có component nào quá dài cần tách nhỏ không, (2) Đã đầy đủ alt cho ảnh và aria-label cho nút tương tác chưa, (3) Giao diện có bị tràn chữ trên màn hình 375px không.",
  },
];

export function PromptLibrary() {
  const [selectedCategory, setSelectedCategory] =
    useState<PromptCategory>("Tất cả");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts =
    selectedCategory === "Tất cả"
      ? promptTemplates
      : promptTemplates.filter((item) => item.category === selectedCategory);

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <div>
      <div
        className="mb-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Lọc mẫu prompt theo nhóm"
      >
        {categories.map((category) => {
          const isSelected = category === selectedCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isSelected
                  ? "bg-primary text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredPrompts.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <Card key={item.id} className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                    {item.category}
                  </span>
                </div>
                <h3 className="mb-1.5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mb-4 text-sm text-slate-600">{item.useCase}</p>
                <pre className="mb-4 whitespace-pre-wrap rounded-lg bg-slate-900 p-4 font-sans text-xs leading-relaxed text-slate-100 sm:text-sm">
                  {item.prompt}
                </pre>
              </div>
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant={isCopied ? "primary" : "outline"}
                  onClick={() => handleCopy(item.id, item.prompt)}
                >
                  {isCopied ? "Đã sao chép Prompt" : "Sao chép Prompt"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
