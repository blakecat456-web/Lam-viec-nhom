import Link from "next/link";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Section } from "@/components/shared/Section";
import { CustomerSupport } from "./_components/CustomerSupport";
import { FaqAccordion } from "./_components/FaqAccordion";
import { PromptLibrary } from "./_components/PromptLibrary";
import { SupportWidget } from "./_components/SupportWidget";
import { WorkflowSteps } from "./_components/WorkflowSteps";

const pillars = [
  {
    title: "Tư duy sản phẩm trước, cú pháp sau",
    description:
      "Thay vì mất nhiều giờ viết khung lặp đi lặp lại, bạn tập trung mô tả luồng trải nghiệm, mục tiêu người dùng và để AI xử lý phần code nền.",
  },
  {
    title: "Vòng lặp nhanh từ ý tưởng đến MVP",
    description:
      "Kết hợp viết prompt theo từng module, chạy thử ngay trên localhost và tinh chỉnh tức thì giúp rút ngắn đáng kể thời gian ra mắt sản phẩm.",
  },
  {
    title: "Kiểm soát chất lượng bằng quy ước rõ ràng",
    description:
      "Dùng file AGENTS.md, khóa phạm vi thư mục và giữ thói quen đọc lại diff để đảm bảo code sạch, đồng bộ và dễ làm việc nhóm.",
  },
];

const goldenRules = [
  {
    title: "Luôn định nghĩa rõ phạm vi chỉnh sửa",
    detail:
      "Chỉ định rõ file/thư mục AI được phép tạo hoặc sửa để tránh làm xáo trộn cấu trúc dùng chung của cả nhóm.",
  },
  {
    title: "Một yêu cầu, một mục tiêu trọng tâm",
    detail:
      "Chia giao diện lớn thành từng khối nhỏ (Hero, Lộ trình, Thư viện Prompt, FAQ) để kiểm chứng chất lượng từng phần.",
  },
  {
    title: "Kiểm tra thực tế trên cả Mobile & Desktop",
    detail:
      "Luôn mở trình duyệt thu nhỏ màn hình kiểm tra tràn chữ, khoảng cách và các nút tương tác trước khi chốt.",
  },
  {
    title: "Cung cấp dữ liệu và log lỗi đầy đủ",
    detail:
      "Khi gặp lỗi, gửi kèm ảnh chụp màn hình hoặc log terminal để AI xử lý đúng nguyên nhân ngay trong một lượt.",
  },
];

const commonMistakes = [
  {
    mistake: "Viết prompt quá chung chung, thiếu ngữ cảnh dự án",
    fix: "Bổ sung đường dẫn trang, đối tượng người dùng, bảng màu sẵn có và tiêu chí hoàn thành cụ thể.",
  },
  {
    mistake: "Yêu cầu sửa quá nhiều tính năng cùng lúc",
    fix: "Tách thành các bước nhỏ, xác nhận từng phần chạy ổn định trên localhost rồi mới đi tiếp.",
  },
  {
    mistake: "Bỏ qua bước kiểm tra lint và build trước khi nộp bài",
    fix: "Chạy kiểm tra lỗi cú pháp, TypeScript và liên kết điều hướng trước khi commit lên nhánh.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <div className="border-b border-slate-200 bg-slate-50">
        <Section className="py-14 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
                <span>Đào tạo thực chiến</span>
                <span aria-hidden="true">•</span>
                <span>Người đào tạo: Đào Thanh Thảo</span>
              </div>
              <h1 className="mb-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-tight">
                Hướng dẫn sử dụng{" "}
                <span className="text-primary">Vibe Code</span> bài bản và hiệu quả
              </h1>
              <div className="mb-6 flex items-center gap-4 rounded-2xl border border-primary/20 bg-white p-4 shadow-sm sm:max-w-xl">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-base font-bold text-white shadow-sm"
                >
                  ĐTT
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Người đào tạo &amp; Dẫn dắt chương trình
                  </p>
                  <p className="text-lg font-bold text-slate-900 sm:text-xl">
                    Đào Thanh Thảo
                  </p>
                </div>
              </div>
              <p className="mb-8 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Biến ý tưởng thành sản phẩm web hoàn chỉnh bằng cách cộng tác thông
                minh cùng AI. Nắm vững quy trình 5 bước, công thức viết prompt chuẩn
                và bộ nguyên tắc kiểm soát chất lượng code dành cho cá nhân và làm
                việc nhóm.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a href="#lo-trinh">
                  <Button type="button" className="px-6 py-3 text-base">
                    Xem lộ trình 5 bước
                  </Button>
                </a>
                <a href="#prompt-mau">
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-white px-6 py-3 text-base"
                  >
                    Lấy bộ Prompt mẫu
                  </Button>
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:max-w-lg">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Quy trình</dt>
                  <dd className="mt-1 text-xl font-bold text-slate-900">5 Bước</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Prompt mẫu</dt>
                  <dd className="mt-1 text-xl font-bold text-slate-900">Thực chiến</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Người đào tạo</dt>
                  <dd className="mt-1 text-xl font-bold text-primary">
                    Đào Thanh Thảo
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    vibe-code-workflow.md
                  </span>
                </div>
                <div className="space-y-4 p-5 text-sm text-slate-200">
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      01. Ngữ cảnh (Context)
                    </p>
                    <p className="rounded-lg bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-200">
                      Dự án Next.js + Tailwind CSS. Tuân thủ AGENTS.md, dùng
                      Button/Card/Section có sẵn trong components/shared.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      02. Nhiệm vụ (Task)
                    </p>
                    <p className="rounded-lg bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-200">
                      Xây dựng trang chủ hướng dẫn Vibe Code với lộ trình tương tác,
                      bộ lọc prompt và mục hỏi đáp tiếng Việt.
                    </p>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-slate-300">
                      Trạng thái kiểm thử
                    </span>
                    <span className="rounded-full bg-primary px-2.5 py-0.5 font-semibold text-white">
                      Sẵn sàng chạy Localhost
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* Giới thiệu người đào tạo */}
      <Section className="pb-4">
        <div className="overflow-hidden rounded-2xl border border-primary/20 bg-white shadow-sm">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-5">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-white shadow-md"
                >
                  ĐTT
                </div>
                <div>
                  <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    Người đào tạo chính
                  </span>
                  <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                    Đào Thanh Thảo
                  </h2>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-700">
                Hướng dẫn sử dụng Vibe Code &amp; Ứng dụng AI trong phát triển web thực chiến
              </p>
            </div>
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Với định hướng lấy sản phẩm thực tế làm trọng tâm,{" "}
                <strong className="font-semibold text-slate-900">
                  Đào Thanh Thảo
                </strong>{" "}
                xây dựng lộ trình Vibe Code giúp người học và các nhóm phát triển
                làm chủ cách giao tiếp với AI, kiểm soát chặt chẽ cấu trúc dự án và
                rút ngắn tối đa thời gian từ ý tưởng đến sản phẩm hoàn chỉnh.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-semibold text-primary">Phương pháp</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    Thực chiến từng bước
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-semibold text-primary">Trọng tâm</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    Code sạch &amp; Dễ mở rộng
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-semibold text-primary">Đồng hành</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    Hỗ trợ 1-1 &amp; Nhóm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Giá trị cốt lõi */}
      <Section title="Tại sao nên làm chủ Vibe Code?">
        <p className="mb-8 max-w-2xl text-slate-600">
          Vibe Code không phải là phó mặc hoàn toàn cho AI, mà là kỹ năng điều phối
          AI đúng ngữ cảnh để tạo ra sản phẩm nhanh, sạch và đúng mục tiêu.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Card key={pillar.title} title={pillar.title} className="h-full">
              <p className="text-sm leading-relaxed">{pillar.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Lộ trình 5 bước */}
      <div id="lo-trinh" className="border-y border-slate-200 bg-slate-50">
        <Section title="Lộ trình 5 bước Vibe Code hiệu quả">
          <p className="mb-8 max-w-2xl text-slate-600">
            Chọn từng bước bên dưới để xem hướng dẫn chi tiết, danh sách việc cần làm
            và lưu ý thực tế từ Đào Thanh Thảo.
          </p>
          <WorkflowSteps />
        </Section>
      </div>

      {/* Thư viện Prompt mẫu */}
      <div id="prompt-mau">
        <Section title="Thư viện Prompt thực chiến">
          <p className="mb-8 max-w-2xl text-slate-600">
            Lọc theo tình huống công việc và sao chép nhanh các mẫu prompt đã chuẩn
            hóa cấu trúc để áp dụng ngay vào dự án của bạn.
          </p>
          <PromptLibrary />
        </Section>
      </div>

      {/* Nguyên tắc vàng & Lỗi thường gặp */}
      <div className="border-y border-slate-200 bg-slate-50">
        <Section title="Nguyên tắc vàng & Cách tránh lỗi thường gặp">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="4 nguyên tắc vàng khi Vibe Code">
              <ul className="mt-3 space-y-4">
                {goldenRules.map((rule, index) => (
                  <li key={rule.title} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {rule.title}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">{rule.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            <Card title="Lỗi phổ biến & Hướng khắc phục">
              <div className="mt-3 space-y-4">
                {commonMistakes.map((item) => (
                  <div
                    key={item.mistake}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      Vấn đề: {item.mistake}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      <span className="font-semibold text-primary">Cách xử lý:</span>{" "}
                      {item.fix}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Section>
      </div>

      {/* FAQ */}
      <Section title="Câu hỏi thường gặp">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Tổng hợp các thắc mắc phổ biến nhất khi mới bắt đầu áp dụng Vibe Code
              vào học tập và phát triển website nhóm.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </Section>

      {/* Hỗ trợ khách hàng */}
      <div id="ho-tro" className="border-t border-slate-200 bg-slate-50">
        <Section title="Hỗ trợ khách hàng">
          <CustomerSupport />
        </Section>
      </div>

      {/* CTA Banner */}
      <Section>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
              Hướng dẫn sử dụng Vibe Code • By Đào Thanh Thảo
            </p>
            <h2 className="mb-2 text-2xl font-bold">
              Sẵn sàng áp dụng Vibe Code vào dự án của bạn?
            </h2>
            <p className="text-sm leading-relaxed text-slate-200">
              Khám phá thêm thông tin về nhóm phát triển hoặc kết nối trực tiếp để
              trao đổi kinh nghiệm thực chiến.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/gioi-thieu">
              <Button
                type="button"
                className="bg-white text-primary hover:bg-slate-100"
              >
                Tìm hiểu thêm
              </Button>
            </Link>
            <Link href="/lien-he">
              <Button
                type="button"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Liên hệ ngay
              </Button>
            </Link>
          </div>
        </div>
      </Section>
      <SupportWidget />
    </div>
  );
}
