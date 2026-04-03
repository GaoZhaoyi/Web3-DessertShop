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
      <h1 className="mt-3 text-3xl font-bold">Order paid</h1>
      <p className="mt-3 max-w-2xl text-zinc-600">
        The local order, wallet signature, and mock payment receipt flow has
        been completed. You can now head to the admin view to inspect
        reconciliation status.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-orange-50 p-5">
          <p className="text-sm text-zinc-500">Order number</p>
          <p className="mt-2 text-xl font-semibold text-zinc-900">{orderNumber}</p>
        </div>
        <div className="rounded-2xl bg-orange-50 p-5">
          <p className="text-sm text-zinc-500">Fulfillment</p>
          <p className="mt-2 text-xl font-semibold text-zinc-900">
            {fulfillmentType === "delivery" ? "Same-day delivery" : "In-store pickup"}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/shop"
          className="rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          Continue shopping
        </Link>
        <Link
          href="/admin"
          className="rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          Open admin and reconciliation
        </Link>
      </div>
    </div>
  );
}
