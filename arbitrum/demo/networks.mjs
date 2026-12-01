// Network table shared by server, client and make-binding.
// USDC addresses: Circle's official page (developers.circle.com/stablecoins/usdc-contract-addresses).
// EIP-712 domain read from the contracts on 30-nov-2026: name "USD Coin", version "2" on both.
import { arbitrum, arbitrumSepolia } from "viem/chains";

export const NETWORKS = {
  "eip155:421614": {
    chain: arbitrumSepolia,
    usdc: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d",
    extra: { name: "USD Coin", version: "2" },
    explorer: "https://sepolia.arbiscan.io/tx/",
    mainnet: false,
  },
  "eip155:42161": {
    chain: arbitrum,
    usdc: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
    extra: { name: "USD Coin", version: "2" },
    explorer: "https://arbiscan.io/tx/",
    mainnet: true,
  },
};

export const PAYAI_FACILITATOR = "https://facilitator.payai.network";

export function getNetwork(id) {
  const n = NETWORKS[id];
  if (!n) throw new Error(`unsupported network ${id}; use one of ${Object.keys(NETWORKS).join(", ")}`);
  return n;
}
