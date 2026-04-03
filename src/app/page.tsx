import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="w-full space-y-8">
      <section className="overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-100 via-amber-50 to-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-medium tracking-[0.2em] text-amber-700">
          SWEETCHAIN
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight">
          为甜品实体店打造的 Web3 会员、下单与溯源体验
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-700">
          当前版本聚焦门店自提、会员互动、活动预约和原料证明展示，先通过本地订单流程打通体验，再逐步衔接钱包签名与链上支付。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
          >
            进入甜品商城
          </Link>
          <Link
            href="/traceability"
            className="rounded-full border border-orange-200 px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-white/80"
          >
            查看原料溯源
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "线上点单 + 门店自提",
            description:
              "从商品浏览、购物车到本地订单创建，先把实体门店的日常购买链路跑通。",
          },
          {
            title: "MetaMask 会员互动",
            description:
              "在连接钱包后展示会员权益、活动徽章与后续可接入的链上身份能力。",
          },
          {
            title: "预约与原料证明",
            description:
              "把烘焙课程、品鉴活动和核心原料证明放进统一的品牌体验里。",
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold">本周主推</h3>
            <p className="mt-2 text-zinc-700">
              下方商品用于展示甜品商城体验，当前已支持基础购物车和结算流程。
            </p>
          </div>
          <Link
            href="/shop"
            className="text-sm font-medium text-amber-700 transition hover:text-amber-800"
          >
            查看全部商品
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <article key={product.id} className="rounded-xl border p-3 shadow-sm">
              <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-lg bg-zinc-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h4 className="font-semibold">{product.name}</h4>
              <p className="mt-1 text-sm text-zinc-600">{product.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-orange-50 px-2 py-1 text-xs text-amber-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-sm font-medium text-amber-700">
                HKD {product.priceHKD} / CNY {product.priceCNY}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
