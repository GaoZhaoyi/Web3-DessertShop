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
import { getStoredOrder, updateStoredOrder } from "@/lib/local-order-store";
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
      setMessage("Please connect your wallet before signing the order.");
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

      setMessage("Order signed successfully. You can now continue to the mock payment step.");
    } catch {
      setMessage("Signing was cancelled or failed. Please try again.");
    }
  }

  function handleSimulatePayment() {
    if (!order || !address || !isSupportedChain) {
      setMessage("Please make sure your wallet is connected and switched to the Sepolia test network.");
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
        <h1 className="mt-3 text-3xl font-bold">Order not found</h1>
        <p className="mt-3 text-zinc-600">
          This payment page depends on a locally stored order record. Please
          create the order from the checkout page first.
        </p>
        <Link
          href="/shop/checkout"
          className="mt-6 inline-flex rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          Back to checkout
        </Link>
      </div>
    );
  }

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">PAYMENT</p>
        <h1 className="mt-2 text-3xl font-bold">Wallet signature and payment confirmation</h1>
        <p className="mt-2 text-zinc-600">
          This version uses a real wallet signature together with a mock payment
          receipt. Later, it can be switched to a real contract payment or
          on-chain proof registration.
        </p>

        <div className="mt-6 rounded-2xl bg-orange-50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">Order number</span>
            <span className="font-semibold text-zinc-900">{order.orderNumber}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-zinc-500">Amount due</span>
            <span className="font-semibold text-zinc-900">HKD {order.totalHKD}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-zinc-500">Current payment status</span>
            <span className="font-semibold text-zinc-900">
              {order.paymentStatus === "paid"
                ? "Paid"
                : order.paymentStatus === "pending_payment"
                  ? "Pending payment"
                  : order.paymentStatus === "signed"
                    ? "Signed"
                    : "Pending signature"}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-zinc-500">Reconciliation status</span>
            <span className="font-semibold text-zinc-900">
              {order.reconciliationStatus === "reconciled"
                ? "Reconciled"
                : order.reconciliationStatus === "pending_review"
                  ? "Pending review"
                  : "Unmatched"}
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-zinc-200 p-5">
            <h2 className="font-semibold">1. Connect wallet and verify network</h2>
            <p className="mt-2 text-sm text-zinc-600">
              Sepolia testnet is recommended for validating the current flow.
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
                  ? "Wallet connected"
                  : isConnecting
                    ? "Connecting..."
                    : metaMaskConnector
                      ? "Connect MetaMask"
                      : "MetaMask not detected"}
              </button>
              <button
                onClick={() => switchChain({ chainId: TARGET_CHAIN_ID })}
                disabled={!isConnected || isSwitchingChain || isSupportedChain}
                className="rounded-full border border-zinc-200 px-4 py-2 text-sm transition hover:bg-zinc-50 disabled:opacity-60"
              >
                {isSupportedChain
                  ? "Already on Sepolia"
                  : isSwitchingChain
                    ? "Switching..."
                    : "Switch to Sepolia"}
              </button>
            </div>
            <div className="mt-4 text-sm text-zinc-600">
              <p>Wallet address: {address ?? "Not connected"}</p>
              <p>Current chain ID: {chainId || "Unknown"}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 p-5">
            <h2 className="font-semibold">2. Sign the order with your wallet</h2>
            <p className="mt-2 text-sm text-zinc-600">
              The wallet signature confirms order authorization and does not
              consume gas.
            </p>
            <button
              onClick={handleSign}
              disabled={!isConnected || isSigning}
              className="mt-4 rounded-full bg-zinc-900 px-4 py-2 text-sm text-white transition hover:bg-zinc-700 disabled:opacity-60"
            >
              {isSigning ? "Signing..." : "Sign order"}
            </button>
          </div>

          <div className="rounded-2xl border border-zinc-200 p-5">
            <h2 className="font-semibold">3. Generate a mock on-chain payment receipt</h2>
            <p className="mt-2 text-sm text-zinc-600">
              This currently generates a mock transaction hash so the admin and
              reconciliation flow can be exercised end to end.
            </p>
            <button
              onClick={handleSimulatePayment}
              disabled={!canSimulatePayment}
              className="mt-4 rounded-full bg-amber-600 px-4 py-2 text-sm text-white transition hover:bg-amber-700 disabled:opacity-60"
            >
              Generate mock payment receipt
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
        <h2 className="text-xl font-semibold">Payment summary</h2>
        <div className="mt-5 space-y-3 text-sm text-zinc-600">
          <div className="flex items-center justify-between">
            <span>Contact</span>
            <span className="font-medium text-zinc-900">{order.customerName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Phone</span>
            <span className="font-medium text-zinc-900">{order.phone}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Fulfillment</span>
            <span className="font-medium text-zinc-900">
              {order.fulfillmentType === "delivery" ? "Same-day delivery" : "In-store pickup"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Pickup slot</span>
            <span className="font-medium text-zinc-900">{order.pickupSlot}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Signature status</span>
            <span className="font-medium text-zinc-900">
              {order.signatureStatus === "signed" ? "Signed" : "Pending signature"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Transaction hash</span>
            <span className="max-w-40 truncate font-medium text-zinc-900">
              {order.txHash ?? "Not generated yet"}
            </span>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-zinc-50 p-4">
          <p className="font-medium text-zinc-900">Signature message</p>
          <pre className="mt-3 whitespace-pre-wrap text-xs text-zinc-600">
            {paymentMessage}
          </pre>
        </div>

        <Link
          href="/admin"
          className="mt-6 inline-flex rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          Open admin reconciliation
        </Link>
      </section>
    </div>
  );
}
