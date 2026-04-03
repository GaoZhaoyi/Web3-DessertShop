export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-orange-100 bg-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
        <p>&copy; {new Date().getFullYear()} SweetChain Dessert Lab</p>
        <p>支持线上点单、门店自提、会员互动与链上证明展示。</p>
      </div>
    </footer>
  );
}
