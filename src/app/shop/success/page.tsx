import Link from "next/link";

type SuccessPageProps = {
  searchParams: Promise<{
    orderNumber?: string;
    fulfillmentType?: string;
  }>;
};

export default async function OrderSuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const orderNumber = params.orderNumber ?? "SC-LOCAL-UNKNOWN";
  const fulfillmentType = params.fulfillmentType ?? "pickup";

  return (
    <div className="w-full rounded-3xl border bg-white px-8 py-12 shadow-sm">
      <p className="text-sm font-medium text-amber-700">ORDER SUCCESS</p>
      <h1 className="mt-3 text-3xl font-bold">订单已支付</h1>
      <p className="mt-3 max-w-2xl text-zinc-600">
        当前已完成本地订单创建、钱包签名和模拟支付回执流程。你现在可以继续进入后台查看对账状态。
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-orange-50 p-5">
          <p className="text-sm text-zinc-500">订单号</p>
          <p className="mt-2 text-xl font-semibold text-zinc-900">{orderNumber}</p>
        </div>
        <div className="rounded-2xl bg-orange-50 p-5">
          <p className="text-sm text-zinc-500">履约方式</p>
          <p className="mt-2 text-xl font-semibold text-zinc-900">
            {fulfillmentType === "delivery" ? "当日配送" : "门店自提"}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/shop"
          className="rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          继续选购
        </Link>
        <Link
          href="/admin"
          className="rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          查看后台与对账
        </Link>
      </div>
    </div>
  );
}
