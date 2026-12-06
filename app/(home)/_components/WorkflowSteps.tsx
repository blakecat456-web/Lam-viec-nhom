"use client";

import { useState } from "react";
import { Card } from "@/components/shared/Card";

interface WorkflowStep {
  id: number;
  shortTitle: string;
  title: string;
  summary: string;
  checklist: string[];
  doTip: string;
  dontTip: string;
}

const steps: WorkflowStep[] = [
  {
    id: 1,
    shortTitle: "Định hình ngữ cảnh",
    title: "Bước 1: Định hình ý tưởng & Ngữ cảnh dự án",
    summary:
      "Trước khi gõ prompt đầu tiên, hãy xác định rõ mục tiêu sản phẩm, người dùng mục tiêu và bộ quy tắc dự án (ví dụ file AGENTS.md) để AI hiểu đúng chuẩn ngay từ đầu.",
    checklist: [
      "Mô tả ngắn gọn bài toán và đối tượng sử dụng trong 2–3 câu.",
      "Chỉ rõ stack đang dùng (Next.js, TypeScript, Tailwind CSS) và ngôn ngữ giao diện.",
      "Liệt kê các file/thư mục không được phép chỉnh sửa.",
    ],
    doTip: "Chuẩn bị sẵn bảng màu, font chữ và cấu trúc thư mục trước khi sinh giao diện.",
    dontTip: "Không mở đầu bằng câu lệnh mơ hồ như 'Làm cho tôi một trang web thật đẹp'.",
  },
  {
    id: 2,
    shortTitle: "Chia nhỏ module",
    title: "Bước 2: Chia nhỏ bài toán thành từng phần độc lập",
    summary:
      "Thay vì yêu cầu AI xây cả hệ thống trong một lượt, hãy tách thành từng phần: bố cục tổng thể, các section chính, rồi mới đến tương tác chi tiết.",
    checklist: [
      "Dựng khung trang (Hero, Nội dung chính, CTA) trước khi thêm hiệu ứng phức tạp.",
      "Tách các khối có state tương tác (tab, accordion, bộ lọc) thành component riêng trong _components.",
      "Hoàn thiện và kiểm tra từng phần trước khi chuyển sang phần tiếp theo.",
    ],
    doTip: "Mỗi lượt prompt chỉ tập trung vào 1 mục tiêu rõ ràng để dễ kiểm soát kết quả.",
    dontTip: "Tránh nhồi nhét 5–6 tính năng lớn vào cùng một yêu cầu khiến AI dễ bỏ sót.",
  },
  {
    id: 3,
    shortTitle: "Prompt có cấu trúc",
    title: "Bước 3: Viết Prompt theo công thức Ngữ cảnh – Nhiệm vụ – Ràng buộc",
    summary:
      "Một prompt hiệu quả luôn trả lời 3 ý: Đang làm ở đâu, cần tạo/sửa gì, và tiêu chí hoàn thành là gì. Càng cụ thể, code sinh ra càng sát ý.",
    checklist: [
      "Ngữ cảnh: Nêu tên trang hoặc đường dẫn thư mục đang thao tác.",
      "Nhiệm vụ: Nêu rõ các khối nội dung, hành vi tương tác và trạng thái hiển thị.",
      "Ràng buộc: Yêu cầu responsive trên mobile/desktop và tái sử dụng component sẵn có.",
    ],
    doTip: "Đưa ví dụ dữ liệu thật (tiếng Việt có dấu) để AI trình bày bố cục sát thực tế.",
    dontTip: "Không dùng chữ giả (Lorem ipsum) vì dễ làm sai lệch độ dài và tỷ lệ giao diện.",
  },
  {
    id: 4,
    shortTitle: "Chạy thử & Debug",
    title: "Bước 4: Kiểm tra trực tiếp trên localhost & Gửi log lỗi chuẩn",
    summary:
      "Luôn mở trình duyệt kiểm tra giao diện ở cả màn hình máy tính và điện thoại. Khi gặp lỗi, hãy chụp ảnh màn hình hoặc copy nguyên văn thông báo lỗi.",
    checklist: [
      "Kiểm tra hiển thị trên màn hình rộng (desktop) và màn hình nhỏ (mobile).",
      "Bấm thử toàn bộ nút bấm, tab chuyển đổi, accordion và các đường dẫn.",
      "Nếu có lỗi 500 hoặc lỗi console, gửi kèm log terminal để AI chẩn đoán chính xác.",
    ],
    doTip: "Mô tả rõ thao tác nào dẫn đến lỗi và kết quả bạn đang mong đợi.",
    dontTip: "Không chỉ nói 'Web bị lỗi rồi, sửa đi' mà không kèm thông tin lỗi.",
  },
  {
    id: 5,
    shortTitle: "Review & Tối ưu",
    title: "Bước 5: Review code, tinh chỉnh UX & Ghi nhớ quy chuẩn",
    summary:
      "Sau khi chạy ổn định, hãy rà soát lại độ tương phản chữ, khoảng cách (spacing), tốc độ tải và dọn dẹp các đoạn code dư thừa trước khi commit.",
    checklist: [
      "Đảm bảo mọi hình ảnh đều có thuộc tính alt mô tả rõ ràng bằng tiếng Việt.",
      "Kiểm tra độ tương phản màu chữ trên nền sáng/tối để dễ đọc.",
      "Tách dữ liệu mẫu gọn gàng để dễ dàng nâng cấp lên API hoặc CMS sau này.",
    ],
    doTip: "Chạy kiểm tra build hoặc lint trước khi đẩy code lên nhánh làm việc.",
    dontTip: "Không giữ lại các component thử nghiệm không dùng đến trong dự án.",
  },
];

export function WorkflowSteps() {
  const [activeId, setActiveId] = useState<number>(1);
  const currentStep = steps.find((step) => step.id === activeId) ?? steps[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Quy trình 5 bước Vibe Code">
        {steps.map((step) => {
          const isActive = step.id === activeId;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(step.id)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                isActive
                  ? "border-primary bg-primary text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:bg-slate-50"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  isActive ? "bg-white text-primary" : "bg-slate-100 text-slate-700"
                }`}
              >
                {step.id}
              </span>
              <span className="text-sm font-semibold">{step.shortTitle}</span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        <Card className="h-full border-slate-200 p-6 sm:p-8">
          <div className="mb-3 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Bước {currentStep.id} / {steps.length}
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900">
            {currentStep.title}
          </h3>
          <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-base">
            {currentStep.summary}
          </p>

          <div className="mb-6">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-800">
              Việc cần làm ở bước này
            </h4>
            <ul className="space-y-2.5">
              {currentStep.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">
                Nên làm
              </p>
              <p className="text-sm text-slate-700">{currentStep.doTip}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-700">
                Cần tránh
              </p>
              <p className="text-sm text-slate-700">{currentStep.dontTip}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
