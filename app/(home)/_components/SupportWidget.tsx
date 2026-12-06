"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/shared/Button";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const quickQuestions = [
  {
    label: "Sửa lỗi Internal Server Error",
    answer:
      "Nếu chạy trên thư mục OneDrive khiến Next.js lỗi ghi cache (.next), bạn hãy chuyển dự án sang ổ D (ví dụ D:\\Lam-viec-nhom), xóa thư mục .next và chạy lại npm run dev.",
  },
  {
    label: "Cài thư viện bị chặn npm.ps1",
    answer:
      "Trên Windows PowerShell bị chặn Execution Policy, bạn dùng lệnh `npm.cmd install` và `npm.cmd run dev` thay cho `npm` để chạy bình thường.",
  },
  {
    label: "Xin mẫu Prompt chuẩn",
    answer:
      "Bạn có thể kéo lên mục 'Thư viện Prompt thực chiến' ngay trên trang chủ để lọc theo nhu cầu và bấm 'Sao chép Prompt' chỉ với 1 lần nhấn.",
  },
];

function getAutoReply(input: string): string {
  const normalized = input.toLowerCase();
  if (normalized.includes("lỗi") || normalized.includes("500") || normalized.includes("error")) {
    return "Bạn hãy kiểm tra log trên terminal hoặc chuyển dự án ra khỏi OneDrive sang ổ D, sau đó gửi nội dung lỗi vào mục 'Hỗ trợ khách hàng' ngay trên trang để được hướng dẫn chi tiết.";
  }
  if (normalized.includes("prompt") || normalized.includes("mẫu")) {
    return "Công thức Prompt chuẩn gồm 3 phần: Ngữ cảnh (Context) -> Nhiệm vụ (Task) -> Ràng buộc (Constraints). Bạn có thể sao chép sẵn tại mục Thư viện Prompt ở trên.";
  }
  if (normalized.includes("liên hệ") || normalized.includes("thảo")) {
    return "Bạn có thể để lại họ tên và email/SĐT tại biểu mẫu Hỗ trợ khách hàng ở cuối trang hoặc truy cập trang Liên hệ (/lien-he) để kết nối với Đào Thanh Thảo.";
  }
  return "Cảm ơn bạn đã nhắn tin! Để được hỗ trợ kỹ lưỡng nhất, bạn hãy chọn một gợi ý nhanh bên dưới hoặc điền biểu mẫu Hỗ trợ khách hàng trên trang chủ nhé.";
}

export function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Xin chào! Mình là trợ lý hỗ trợ Vibe Code (By Đào Thanh Thảo). Bạn đang cần giúp gì?",
    },
  ]);

  function handleQuickQuestion(label: string, answer: string) {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: label },
      { id: `b-${Date.now() + 1}`, sender: "bot", text: answer },
    ]);
  }

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const reply = getAutoReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: "bot", text: reply },
    ]);
    setInput("");
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Hộp thoại hỗ trợ khách hàng"
          className="mb-3 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        >
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">Hỗ trợ khách hàng</p>
              <p className="text-xs text-slate-200">
                Trợ lý Vibe Code • Phản hồi nhanh
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng hộp thoại hỗ trợ"
              className="rounded-lg px-2 py-1 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              ✕
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                    msg.sender === "user"
                      ? "bg-primary text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 bg-white px-3 py-2">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Câu hỏi nhanh
            </p>
            <div className="flex flex-wrap gap-1.5">
              {quickQuestions.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleQuickQuestion(item.label, item.answer)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi của bạn..."
              aria-label="Nhập câu hỏi hỗ trợ"
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none"
            />
            <Button type="submit" className="px-3.5 py-2">
              Gửi
            </Button>
          </form>
        </div>
      )}

      <div className="flex justify-end">
        <Button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="rounded-full px-5 py-3 shadow-lg"
        >
          {isOpen ? "Thu gọn hỗ trợ" : "Hỗ trợ khách hàng"}
        </Button>
      </div>
    </div>
  );
}
