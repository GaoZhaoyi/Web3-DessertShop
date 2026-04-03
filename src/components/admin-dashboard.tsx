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
        <h1 className="mt-2 text-3xl font-bold">后台订单与对账看板</h1>
        <p className="mt-2 max-w-3xl text-zinc-600">
          当前后台基于本地订单记录实现，重点验证签名、支付状态和对账状态的流转。后续可替换为数据库与链上事件同步服务。
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          ["订单总数", stats.totalOrders],
          ["已支付", stats.paidOrders],
          ["待复核", stats.pendingReview],
          ["已对账", stats.reconciled],
        ].map(([label, value]) => (
          <article key={label} className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-zinc-500">{label}</p>
            <p className="mt-3 text-3xl font-bold text-zinc-900">{value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">订单列表</h2>
          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value as ReconciliationStatus | "all"
              )
            }
            className="rounded-full border border-zinc-200 px-4 py-2 text-sm"
          >
            <option value="all">全部对账状态</option>
            <option value="unmatched">未匹配</option>
            <option value="pending_review">待复核</option>
            <option value="reconciled">已对账</option>
          </select>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-200 px-6 py-12 text-center text-sm text-zinc-500">
            还没有可用于对账的订单。请先完成结算、签名和支付流程。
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
                      {order.fulfillmentType === "delivery" ? "当日配送" : "门店自提"} ·{" "}
                      {order.pickupSlot}
                    </p>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-semibold text-zinc-900">HKD {order.totalHKD}</p>
                    <p className="mt-1 text-zinc-500">
                      支付状态：
                      {order.paymentStatus === "paid"
                        ? "已支付"
                        : order.paymentStatus === "pending_payment"
                          ? "待支付"
                          : order.paymentStatus === "signed"
                            ? "已签名"
                            : "待签名"}
                    </p>
                    <p className="mt-1 text-zinc-500">
                      对账状态：
                      {order.reconciliationStatus === "reconciled"
                        ? "已对账"
                        : order.reconciliationStatus === "pending_review"
                          ? "待复核"
                          : "未匹配"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-zinc-600 md:grid-cols-3">
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-xs text-zinc-500">钱包地址</p>
                    <p className="mt-2 break-all text-zinc-900">
                      {order.walletAddress ?? "尚未绑定"}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-xs text-zinc-500">交易哈希</p>
                    <p className="mt-2 break-all text-zinc-900">
                      {order.txHash ?? "尚未生成"}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-3">
                    <p className="text-xs text-zinc-500">备注</p>
                    <p className="mt-2 text-zinc-900">{order.notes || "无"}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() =>
                      handleStatusChange(order.orderNumber, "pending_review")
                    }
                    className="rounded-full border border-zinc-200 px-4 py-2 text-sm transition hover:bg-zinc-50"
                  >
                    标记待复核
                  </button>
                  <button
                    onClick={() =>
                      handleStatusChange(order.orderNumber, "reconciled")
                    }
                    className="rounded-full bg-amber-600 px-4 py-2 text-sm text-white transition hover:bg-amber-700"
                  >
                    标记已对账
                  </button>
                  <button
                    onClick={() => handleStatusChange(order.orderNumber, "unmatched")}
                    className="rounded-full border border-zinc-200 px-4 py-2 text-sm transition hover:bg-zinc-50"
                  >
                    重置为未匹配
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
