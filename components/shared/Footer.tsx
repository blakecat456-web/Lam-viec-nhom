export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row">
        <p>© {new Date().getFullYear()} Website Nhóm. Bảo lưu mọi quyền.</p>
        <p>Xây dựng bằng Next.js, TypeScript &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
