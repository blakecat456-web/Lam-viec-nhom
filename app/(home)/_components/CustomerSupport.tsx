"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";

const supportTopics = [
  "Cài đặt & Chạy Localhost",
  "Hướng dẫn viết Prompt Vibe Code",
  "Sửa lỗi (Debug) giao diện & server",
  "Tư vấn làm việc nhóm với AI",
];

const supportChannels = [
  {
    label: "Thời gian hỗ trợ",
    value: "08:00 – 21:00 (Thứ 2 – Chủ nhật)",
  },
  {
    label: "Phản hồi trung bình",
    value: "Trong vòng 15 phút",
  },
  {
    label: "Phụ trách chuyên môn",
    value: "Đào Thanh Thảo & Đội ngũ Vibe Code",
  },
];

export function CustomerSupport() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(supportTopics[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError("Vui lòng điền đầy đủ họ tên, thông tin liên hệ và nội dung cần hỗ trợ.");
      return;
    }

    setError(null);
    const randomCode = `HT-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketCode(randomCode);
    setName("");
    setContact("");
    setMessage("");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        <div>
          <span className="mb-3 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Trung tâm hỗ trợ khách hàng
          </span>
          <h3 className="mb-3 text-xl font-bold text-slate-900 sm:text-2xl">
            Gặp khó khăn khi thực hành Vibe Code?
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Gửi câu hỏi, ảnh chụp lỗi hoặc vấn đề bạn đang gặp phải. Đội ngũ hỗ trợ
            sẽ hướng dẫn bạn xử lý từng bước để dự án chạy mượt mà trên localhost và
            khi triển khai.
          </p>
        </div>

        <div className="space-y-3">
          {supportChannels.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="text-sm text-slate-600">
          Hoặc xem thêm thông tin tại trang{" "}
          <Link href="/lien-he" className="font-semibold text-primary hover:underline">
            Liên hệ
          </Link>
          .
        </div>
      </div>

      <div className="lg:col-span-7">
        <Card className="p-6 sm:p-8">
          {ticketCode ? (
            <div className="space-y-4 py-4 text-center sm:text-left">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Đã tiếp nhận yêu cầu • Mã {ticketCode}
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                Cảm ơn bạn đã gửi yêu cầu hỗ trợ!
              </h4>
              <p className="text-sm leading-relaxed text-slate-600">
                Yêu cầu của bạn đã được ghi nhận thành công. Bộ phận hỗ trợ sẽ phản
                hồi qua thông tin liên hệ bạn đã cung cấp trong thời gian sớm nhất.
              </p>
              <div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setTicketCode(null)}
                >
                  Gửi thêm yêu cầu khác
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <h4 className="text-lg font-bold text-slate-900">
                  Gửi yêu cầu hỗ trợ trực tiếp
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  Điền thông tin bên dưới để nhận hướng dẫn chi tiết.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-medium text-slate-900"
                >
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="support-name"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Văn An"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="support-contact"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Email hoặc Số điện thoại
                  </label>
                  <input
                    id="support-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email@domain.com hoặc 09xx..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-topic"
                  className="mb-1.5 block text-sm font-medium text-slate-800"
                >
                  Chủ đề cần hỗ trợ
                </label>
                <select
                  id="support-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {supportTopics.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="mb-1.5 block text-sm font-medium text-slate-800"
                >
                  Mô tả vấn đề hoặc nội dung cần tư vấn
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mô tả bước bạn đang thực hiện, thông báo lỗi gặp phải (nếu có)..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500">
                  Thông tin của bạn chỉ dùng để phản hồi yêu cầu hỗ trợ.
                </p>
                <Button type="submit" className="px-6 py-2.5">
                  Gửi yêu cầu hỗ trợ
                </Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
