"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState, useTransition } from "react";
import { useCart } from "@/components/cart-provider";
import { upsertStoredOrder } from "@/lib/local-order-store";
import type { CheckoutFormData, OrderRecord } from "@/types/store";

const initialForm: CheckoutFormData = {
  customerName: "",
  phone: "",
  fulfillmentType: "pickup",
  pickupSlot: "今天 18:30-19:00",
  notes: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalHKD, subtotalCNY, updateQuantity, removeItem, clearCart } =
    useCart();
  const [form, setForm] = useState(initialForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const serviceFeeHKD = items.length > 0 ? 12 : 0;
  const serviceFeeCNY = items.length > 0 ? 11 : 0;
  const totalHKD = subtotalHKD + serviceFeeHKD;
  const totalCNY = subtotalCNY + serviceFeeCNY;

  const canSubmit = useMemo(() => {
    return (
      items.length > 0 &&
      form.customerName.trim().length > 1 &&
      form.phone.trim().length >= 6
    );
  }, [form.customerName, form.phone, items.length]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      setErrorMessage("请先补全联系人信息，并确认购物车中有商品。");
      return;
    }

    setErrorMessage("");

    startTransition(async () => {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: form,
          items,
          totals: {
            hkd: totalHKD,
            cny: totalCNY,
          },
        }),
      });

      if (!response.ok) {
        setErrorMessage("订单创建失败，请稍后重试。");
        return;
      }

      const data = (await response.json()) as {
        orderNumber: string;
        fulfillmentType: "pickup" | "delivery";
      };

      const localOrder: OrderRecord = {
        orderNumber: data.orderNumber,
        createdAt: new Date().toISOString(),
        customerName: form.customerName,
        phone: form.phone,
        fulfillmentType: data.fulfillmentType,
        pickupSlot: form.pickupSlot,
        notes: form.notes,
        items,
        totalHKD,
        totalCNY,
        signatureStatus: "unsigned",
        paymentStatus: "pending_signature",
        reconciliationStatus: "unmatched",
      };

      upsertStoredOrder(localOrder);
      clearCart();
      router.push(`/shop/payment/${data.orderNumber}`);
    });
  }

  if (items.length === 0) {
    return (
      <div className="w-full rounded-3xl border border-dashed border-amber-300 bg-white px-8 py-12 text-center">
        <p className="text-sm font-medium text-amber-700">CHECKOUT</p>
        <h1 className="mt-3 text-3xl font-bold">购物车还是空的</h1>
        <p className="mx-auto mt-3 max-w-xl text-zinc-600">
          先去甜品商城挑选想要的商品，再回来完成下单。后续我们会在这里接入本地订单创建与链上支付流程。
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          前往选购
        </Link>
      </div>
    );
  }

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[1.3fr_0.9fr]">
      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">CHECKOUT</p>
        <h1 className="mt-2 text-3xl font-bold">确认订单与取货信息</h1>
        <p className="mt-2 text-zinc-600">
          当前阶段会先创建本地订单，然后进入钱包签名与支付确认流程，便于后续接入后台对账。
        </p>

        <div className="mt-8 space-y-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-zinc-200 p-4 md:flex-row md:items-center"
            >
              <div className="relative h-24 w-full overflow-hidden rounded-2xl bg-zinc-100 md:w-28">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </div>
              <div className="flex-1">
                <h2 className="font-semibold">{item.name}</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  HKD {item.priceHKD} / CNY {item.priceCNY}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <label className="text-sm text-zinc-600">
                    数量
                    <select
                      className="ml-2 rounded-full border border-zinc-200 px-3 py-1 text-sm"
                      value={item.quantity}
                      onChange={(event) =>
                        updateQuantity(item.id, Number(event.target.value))
                      }
                    >
                      {[1, 2, 3, 4, 5].map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-sm text-rose-600 transition hover:text-rose-700"
                  >
                    移除
                  </button>
                </div>
              </div>
              <div className="text-sm font-medium text-amber-700">
                HKD {item.priceHKD * item.quantity}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">填写下单信息</h2>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm">
            <span className="mb-2 block text-zinc-700">联系人</span>
            <input
              value={form.customerName}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  customerName: event.target.value,
                }))
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-amber-400"
              placeholder="例如：陈同学"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-2 block text-zinc-700">联系电话</span>
            <input
              value={form.phone}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  phone: event.target.value,
                }))
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-amber-400"
              placeholder="用于取货通知"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-2 block text-zinc-700">履约方式</span>
            <select
              value={form.fulfillmentType}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  fulfillmentType: event.target.value as "pickup" | "delivery",
                }))
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-amber-400"
            >
              <option value="pickup">门店自提</option>
              <option value="delivery">当日配送</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-2 block text-zinc-700">预约时段</span>
            <select
              value={form.pickupSlot}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  pickupSlot: event.target.value,
                }))
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-amber-400"
            >
              <option>今天 18:30-19:00</option>
              <option>今天 19:00-19:30</option>
              <option>明天 12:00-12:30</option>
              <option>明天 18:00-18:30</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-2 block text-zinc-700">备注</span>
            <textarea
              value={form.notes}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  notes: event.target.value,
                }))
              }
              className="min-h-28 w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-amber-400"
              placeholder="例如：少糖、生日贺卡、不要一次性餐具"
            />
          </label>

          <div className="rounded-2xl bg-orange-50 p-4 text-sm text-zinc-700">
            <p className="font-medium text-zinc-900">订单摘要</p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between">
                <span>商品小计</span>
                <span>HKD {subtotalHKD}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>服务费</span>
                <span>HKD {serviceFeeHKD}</span>
              </div>
              <div className="flex items-center justify-between border-t border-orange-100 pt-2 font-semibold text-zinc-900">
                <span>应付总额</span>
                <span>HKD {totalHKD}</span>
              </div>
              <div className="text-xs text-zinc-500">参考人民币：CNY {totalCNY}</div>
            </div>
          </div>

          {errorMessage ? (
            <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {errorMessage}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={!canSubmit || isPending}
            className="w-full rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "正在创建订单..." : "创建订单并进入钱包支付"}
          </button>
        </form>
      </section>
    </div>
  );
}
