// Arbitrum networks Nirium supports. USDC addresses from Circle's official list
// (developers.circle.com/stablecoins/usdc-contract-addresses). EIP-712 domain read from both
// contracts on 30-nov-2026: name "USD Coin", version "2" on Arbitrum Sepolia and Arbitrum One
// (it lives in each row anyway, because on other chains it differs per network).
import { arbitrum, arbitrumSepolia } from "viem/chains";

export const NETWORKS = Object.freeze({
  "eip155:421614": { chain: arbitrumSepolia, usdc: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d", extra: Object.freeze({ name: "USD Coin", version: "2" }), explorer: "https://sepolia.arbiscan.io/tx/", mainnet: false },
  "eip155:42161": { chain: arbitrum, usdc: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", extra: Object.freeze({ name: "USD Coin", version: "2" }), explorer: "https://arbiscan.io/tx/", mainnet: true },
});
export const TESTNET = "eip155:421614";
export const MAINNET = "eip155:42161";
export const USDC_DECIMALS = 6;
/** Independent x402 facilitator used by default. Nirium does not run one. */
export const PAYAI_FACILITATOR = "https://facilitator.payai.network";

export function getNetwork(id) {
  const n = NETWORKS[id];
  if (!n) throw new Error(`unsupported network ${id}; use one of ${Object.keys(NETWORKS).join(", ")}`);
  return n;
}

/** "$0.01" or "0.01" -> atomic USDC units as a string. Rejects more than 6 decimals. */
export function dollarsToAtomic(price) {
  const m = /^\$?(\d+)(?:\.(\d{1,6}))?$/.exec(String(price).trim());
  if (!m) throw new Error(`price "${price}" must look like "$0.01" (at most 6 decimals)`);
  const atomic = BigInt(m[1]) * 1_000_000n + BigInt((m[2] ?? "").padEnd(6, "0") || "0");
  if (atomic <= 0n) throw new Error(`price "${price}" must be above zero`);
  return atomic.toString();
}
