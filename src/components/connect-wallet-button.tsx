"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";

function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function ConnectWalletButton() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <button
        onClick={() => disconnect()}
        className="rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700 transition hover:bg-black/5"
      >
        {shortAddress(address)} | Disconnect
      </button>
    );
  }

  const metaMaskConnector = connectors.find(
    (connector) => connector.id === "metaMask"
  );

  return (
    <button
      onClick={() => metaMaskConnector && connect({ connector: metaMaskConnector })}
      className="rounded-full bg-amber-600 px-4 py-2 text-sm text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
      disabled={!metaMaskConnector || isPending}
    >
      {isPending
        ? "Connecting..."
        : metaMaskConnector
          ? "Connect MetaMask"
          : "MetaMask not detected"}
    </button>
  );
}
