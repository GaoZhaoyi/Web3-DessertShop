import Link from "next/link";
import { CartLink } from "@/components/cart-link";
import { ConnectWalletButton } from "@/components/connect-wallet-button";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/shop", label: "甜品商城" },
  { href: "/membership", label: "会员权益" },
  { href: "/reservations", label: "活动预约" },
  { href: "/traceability", label: "原料溯源" },
  { href: "/admin", label: "后台对账" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-orange-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-zinc-900">
          SweetChain
        </Link>
        <nav className="hidden gap-5 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-600 transition hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CartLink />
          <ConnectWalletButton />
        </div>
      </div>
    </header>
  );
}
