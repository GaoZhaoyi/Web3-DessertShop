"use client";

import { useMemo, useState } from "react";
import {
  getStoredOrders,
  updateReconciliationStatus,
} from "@/lib/local-order-store";
import type { OrderRecord, ReconciliationStatus } from "@/types/store";

export function AdminDashboard() {
  const [orders, setOrders] = useState<OrderRecord[]>(() => getStoredOrders());
  const [statusFilter, setStatusFilter] = useState<ReconciliationStatus | "all">(
    "all"
  );

  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") {
      return orders;
    }

    return orders.filter((order) => order.reconciliationStatus === statusFilter);
  }, [orders, statusFilter]);

  const stats = useMemo(() => {
    return {
      totalOrders: orders.length,
      paidOrders: orders.filter((order) => order.paymentStatus === "paid").length,
      pendingReview: orders.filter(
        (order) => order.reconciliationStatus === "pending_review"
      ).length,
      reconciled: orders.filter(
        (order) => order.reconciliationStatus === "reconciled"
      ).length,
    };
  }, [orders]);

  function handleStatusChange(
    orderNumber: string,
    reconciliationStatus: ReconciliationStatus
  ) {
    const updated = updateReconciliationStatus(orderNumber, reconciliationStatus);

    if (!updated) {
      return;
    }

    setOrders(getStoredOrders());
  }

  return (
    <div className="w-full space-y-6">
      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">ADMIN & RECONCILIATION</p>
        <h1 className="mt-2 text-3xl font-bold">Order operations and reconciliation dashboard</h1>
        <p className="mt-2 max-w-3xl text-zinc-600">
          The current admin flow is built on local order records and focuses on
          validating wallet signatures, payment status, and reconciliation state
          transitions. Later, it can be replaced with a database and an
          on-chain event sync service.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          ["Total orders", stats.totalOrders],
          ["Paid", stats.paidOrders],
          ["Pending review", stats.pendingReview],
          ["Reconciled", stats.reconciled],
        ].map(([label, value]) => (
          <article key={label} className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-zinc-500">{label}</p>
            <p className="mt-3 text-3xl font-bold text-zinc-900">{value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Order list</h2>
          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value as ReconciliationStatus | "all"
              )
            }
            className="rounded-full border border-zinc-200 px-4 py-2 text-sm"
          >
            <option value="all">All reconciliation states</option>
            <option value="unmatched">Unmatched</option>
            <option value="pending_review">Pending review</option>
            <option value="reconciled">Reconciled</option>
          </select>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-200 px-6 py-12 text-center text-sm text-zinc-500">
            No orders are available for reconciliation yet. Complete checkout,
            signing, and payment first.
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredOrders.map((order) => (
              <article
                key={order.orderNumber}
                className="rounded-2xl border border-zinc-200 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-zinc-500">{order.orderNumber}</p>
                    <h3 className="mt-1 text-lg font-semibold">{order.customerName}</h3>
                    <p className="mt-2 text-sm text-zinc-600">
                      {order.fulfillmentType === "delivery" ? "Same-day delivery" : "In-store pickup"} · {order.pickupSlot}
                    </p>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-semibold text-zinc-900">HKD {order.totalHKD}</p>
                    <p className="mt-1 text-zinc-500">
                      Payment status: {order.paymentStatus === "paid"
                        ? "Paid"
                        : order.paymentStatus === "pending_payment"
                          ? "Pending payment"
                          : order.paymentStatus === "signed"
                            ? "Signed"
                            : "Pending signature"}
                    </p>
                    <p className="mt-1 text-zinc-500">
                      Reconciliation status: {order.reconciliationStatus === "reconciled"
                        ? "Reconciled"
                        : order.reconciliationStatus === "pending_review"
                          ? "Pending review"
                          : "Unmatched"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-zinc-600 md:grid-cols-3">
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-xs text-zinc-500">Wallet address</p>
                    <p className="mt-2 break-all text-zinc-900">
                      {order.walletAddress ?? "Not linked yet"}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-xs text-zinc-500">Transaction hash</p>
                    <p className="mt-2 break-all text-zinc-900">
                      {order.txHash ?? "Not generated yet"}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-xs text-zinc-500">Notes</p>
                    <p className="mt-2 text-zinc-900">{order.notes || "None"}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() =>
                      handleStatusChange(order.orderNumber, "pending_review")
                    }
                    className="rounded-full border border-zinc-200 px-4 py-2 text-sm transition hover:bg-zinc-50"
                  >
                    Mark as pending review
                  </button>
                  <button
                    onClick={() =>
                      handleStatusChange(order.orderNumber, "reconciled")
                    }
                    className="rounded-full bg-amber-600 px-4 py-2 text-sm text-white transition hover:bg-amber-700"
                  >
                    Mark as reconciled
                  </button>
                  <button
                    onClick={() => handleStatusChange(order.orderNumber, "unmatched")}
                    className="rounded-full border border-zinc-200 px-4 py-2 text-sm transition hover:bg-zinc-50"
                  >
                    Reset to unmatched
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
