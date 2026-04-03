"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  useAccount,
  useChainId,
  useConnect,
  useSignMessage,
  useSwitchChain,
} from "wagmi";
import {
  getStoredOrder,
  updateStoredOrder,
} from "@/lib/local-order-store";
import type { OrderRecord } from "@/types/store";

const TARGET_CHAIN_ID = 11155111;

function buildSignatureMessage(order: OrderRecord) {
  return [
    "SweetChain Order Authorization",
    `Order: ${order.orderNumber}`,
    `Customer: ${order.customerName}`,
    `Fulfillment: ${order.fulfillmentType}`,
    `Pickup Slot: ${order.pickupSlot}`,
    `Total HKD: ${order.totalHKD}`,
    `Created At: ${order.createdAt}`,
  ].join("\n");
}

function makeMockTxHash(orderNumber: string) {
  const suffix = `${Date.now().toString(16)}${orderNumber
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase()}`;
  return `0x${suffix.padEnd(64, "0").slice(0, 64)}`;
}

export function PaymentClient({ orderNumber }: { orderNumber: string }) {
  const router = useRouter();
  const [order, setOrder] = useState<OrderRecord | null>(() =>
    getStoredOrder(orderNumber)
  );
  const [message, setMessage] = useState("");
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { connect, connectors, isPending: isConnecting } = useConnect();
  const { switchChain, isPending: isSwitchingChain } = useSwitchChain();
  const { signMessageAsync, isPending: isSigning } = useSignMessage();
  const metaMaskConnector = connectors.find(
    (connector) => connector.id === "metaMask"
  );

  const isSupportedChain = chainId === TARGET_CHAIN_ID;
  const canSimulatePayment =
    order !== null &&
    isConnected &&
    Boolean(address) &&
    isSupportedChain &&
    order.signatureStatus === "signed" &&
    order.paymentStatus !== "paid";

  const paymentMessage = useMemo(() => {
    if (!order) {
      return "";
    }

    return buildSignatureMessage(order);
  }, [order]);

  async function handleSign() {
    if (!order || !address) {
      setMessage("请先连接钱包后再进行订单签名。");
      return;
    }

    try {
      const signature = await signMessageAsync({
        message: paymentMessage,
      });

      const updated = updateStoredOrder(order.orderNumber, (current) => ({
        ...current,
        walletAddress: address,
        chainId,
        signature,
        signatureStatus: "signed",
        paymentStatus:
          current.paymentStatus === "pending_signature"
            ? "pending_payment"
            : current.paymentStatus,
        reconciliationStatus: "unmatched",
      }));

      if (updated) {
        setOrder(updated);
      }

      setMessage("订单签名已完成，可以继续模拟链上支付。");
    } catch {
      setMessage("签名已取消或失败，请重试。");
    }
  }

  function handleSimulatePayment() {
    if (!order || !address || !isSupportedChain) {
      setMessage("请确保钱包已连接，并切换到 Sepolia 测试网络。");
      return;
    }

    const txHash = makeMockTxHash(order.orderNumber);
    const updated = updateStoredOrder(order.orderNumber, (current) => ({
      ...current,
      walletAddress: address,
      chainId,
      txHash,
      paidAt: new Date().toISOString(),
      paymentStatus: "paid",
      reconciliationStatus: "pending_review",
    }));

    if (updated) {
      setOrder(updated);
      router.push(
        `/shop/success?orderNumber=${updated.orderNumber}&fulfillmentType=${updated.fulfillmentType}`
      );
    }
  }

  if (!order) {
    return (
      <div className="w-full rounded-3xl border border-dashed border-amber-300 bg-white px-8 py-12 text-center">
        <p className="text-sm font-medium text-amber-700">PAYMENT</p>
        <h1 className="mt-3 text-3xl font-bold">未找到对应订单</h1>
        <p className="mt-3 text-zinc-600">
          该支付页依赖本地订单记录，请先从结算页创建订单。
        </p>
        <Link
          href="/shop/checkout"
          className="mt-6 inline-flex rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          返回结算页
        </Link>
      </div>
    );
  }

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">PAYMENT</p>
        <h1 className="mt-2 text-3xl font-bold">钱包签名与支付确认</h1>
        <p className="mt-2 text-zinc-600">
          当前版本使用真实钱包签名配合模拟支付回执，后续可切换为真实合约支付或链上证明登记。
        </p>

        <div className="mt-6 rounded-2xl bg-orange-50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">订单号</span>
            <span className="font-semibold text-zinc-900">{order.orderNumber}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-zinc-500">应付金额</span>
            <span className="font-semibold text-zinc-900">HKD {order.totalHKD}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-zinc-500">当前支付状态</span>
            <span className="font-semibold text-zinc-900">
              {order.paymentStatus === "paid"
                ? "已支付"
                : order.paymentStatus === "pending_payment"
                  ? "待支付"
                  : order.paymentStatus === "signed"
                    ? "已签名"
                    : "待签名"}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-zinc-500">对账状态</span>
            <span className="font-semibold text-zinc-900">
              {order.reconciliationStatus === "reconciled"
                ? "已对账"
                : order.reconciliationStatus === "pending_review"
                  ? "待复核"
                  : "未匹配"}
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-zinc-200 p-5">
            <h2 className="font-semibold">1. 连接钱包并检查网络</h2>
            <p className="mt-2 text-sm text-zinc-600">
              推荐使用 Sepolia 测试网进行当前流程验证。
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() =>
                  metaMaskConnector && connect({ connector: metaMaskConnector })
                }
                disabled={isConnecting || isConnected || !metaMaskConnector}
                className="rounded-full border border-zinc-200 px-4 py-2 text-sm transition hover:bg-zinc-50 disabled:opacity-60"
              >
                {isConnected
                  ? "钱包已连接"
                  : isConnecting
                    ? "连接中..."
                    : metaMaskConnector
                      ? "连接 MetaMask"
                      : "未检测到 MetaMask"}
              </button>
              <button
                onClick={() => switchChain({ chainId: TARGET_CHAIN_ID })}
                disabled={!isConnected || isSwitchingChain || isSupportedChain}
                className="rounded-full border border-zinc-200 px-4 py-2 text-sm transition hover:bg-zinc-50 disabled:opacity-60"
              >
                {isSupportedChain
                  ? "已在 Sepolia"
                  : isSwitchingChain
                    ? "切换中..."
                    : "切换到 Sepolia"}
              </button>
            </div>
            <div className="mt-4 text-sm text-zinc-600">
              <p>钱包地址：{address ?? "未连接"}</p>
              <p>当前链 ID：{chainId || "未知"}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 p-5">
            <h2 className="font-semibold">2. 对订单进行钱包签名</h2>
            <p className="mt-2 text-sm text-zinc-600">
              钱包签名用于确认订单授权，不会产生 gas 成本。
            </p>
            <button
              onClick={handleSign}
              disabled={!isConnected || isSigning}
              className="mt-4 rounded-full bg-zinc-900 px-4 py-2 text-sm text-white transition hover:bg-zinc-700 disabled:opacity-60"
            >
              {isSigning ? "签名中..." : "签名确认订单"}
            </button>
          </div>

          <div className="rounded-2xl border border-zinc-200 p-5">
            <h2 className="font-semibold">3. 模拟链上支付回执</h2>
            <p className="mt-2 text-sm text-zinc-600">
              当前先模拟生成交易哈希，用于打通后台对账与支付状态流。
            </p>
            <button
              onClick={handleSimulatePayment}
              disabled={!canSimulatePayment}
              className="mt-4 rounded-full bg-amber-600 px-4 py-2 text-sm text-white transition hover:bg-amber-700 disabled:opacity-60"
            >
              生成模拟支付回执
            </button>
          </div>
        </div>

        {message ? (
          <p className="mt-4 rounded-2xl bg-orange-50 px-4 py-3 text-sm text-zinc-700">
            {message}
          </p>
        ) : null}
      </section>

      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">支付摘要</h2>
        <div className="mt-5 space-y-3 text-sm text-zinc-600">
          <div className="flex items-center justify-between">
            <span>联系人</span>
            <span className="font-medium text-zinc-900">{order.customerName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>联系电话</span>
            <span className="font-medium text-zinc-900">{order.phone}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>履约方式</span>
            <span className="font-medium text-zinc-900">
              {order.fulfillmentType === "delivery" ? "当日配送" : "门店自提"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>预约时段</span>
            <span className="font-medium text-zinc-900">{order.pickupSlot}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>签名状态</span>
            <span className="font-medium text-zinc-900">
              {order.signatureStatus === "signed" ? "已签名" : "待签名"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>交易哈希</span>
            <span className="max-w-40 truncate font-medium text-zinc-900">
              {order.txHash ?? "尚未生成"}
            </span>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-zinc-50 p-4">
          <p className="font-medium text-zinc-900">签名原文</p>
          <pre className="mt-3 whitespace-pre-wrap text-xs text-zinc-600">
            {paymentMessage}
          </pre>
        </div>

        <Link
          href="/admin"
          className="mt-6 inline-flex rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          前往后台查看对账
        </Link>
      </section>
    </div>
  );
}
