// Builds test fixtures from a real PayAI settlement on Arbitrum One: Nirium's own selftest payment of
// 0.01 USDC on 1-dic-2026 (block 529265998). A team test with team funds, not usage; it only proves
// the verifier against the chain. (An earlier version pointed at a Base tx by mistake.)
// The signature cases use a throwaway key generated in memory, never saved.
import { mkdirSync, writeFileSync } from "node:fs";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { contentSha256, STATEMENT_PREFIX, VERSION } from "./verify-evm-receipt.mjs";

const clone = (o) => JSON.parse(JSON.stringify(o));
const record = {
  labels: ["selftest"],
  payment: {
    amount: "10000",
    asset: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
    decimals: 6,
    from: "0xf7D002d6E6063203DBA2Db7e1AF4b95D5E502572",
    locator: { index: 1, kind: "evm-log" },
    network: "eip155:42161",
    to: "0x1dfBCA8E9f8530e13299C03721808f62f5E4174f",
    tx: "0x47be2a4a11393614a83968360dc350a6ca158766c3122da40ae38bd057583509",
    x402: {
      nonce: "0x4b6e8be625eb5d679900f1907e7d928c233be98f1d384886fb3624d9d8face88",
      resource: "Nirium selftest resource (local server, test fixture)",
      scheme: "exact",
    },
  },
  purpose: { note: "verifier test against Nirium's own selftest settlement on Arbitrum One", ref: "fixture-arbitrum-2026-12-01" },
};
const doc = (rec) => ({ version: VERSION, content_sha256: contentSha256(rec), record: rec, network: rec.payment.network });
const withPayment = (patch) => { const r = clone(record); Object.assign(r.payment, patch); return doc(r); };

mkdirSync("fixtures", { recursive: true });
const w = (name, d) => writeFileSync(`fixtures/${name}.json`, JSON.stringify(d, null, 2));

w("payai-ok", doc(clone(record)));
w("payai-bad-index", withPayment({ locator: { index: 280, kind: "evm-log" } }));
w("payai-bad-amount", withPayment({ amount: "1001" }));
w("payai-bad-to", withPayment({ to: "0xc6699d2aada6c36dfea5c248dd70f9cb0235cb63" }));
w("payai-bad-nonce", withPayment({ x402: { ...record.payment.x402, nonce: "0x" + "00".repeat(32) } }));
w("payai-bad-content-sha256", { ...doc(clone(record)), content_sha256: "00" + contentSha256(record).slice(2) });

const acct = privateKeyToAccount(generatePrivateKey());
const signed = doc(clone(record));
signed.agent = { alg: "eip191-secp256k1", key: acct.address, statement: STATEMENT_PREFIX + signed.content_sha256 };
signed.agent.signature = await acct.signMessage({ message: signed.agent.statement });
w("payai-sig-ephemeral", signed);
const tampered = clone(signed);
tampered.record.payment.amount = "1001"; // altered after signing, hash not recomputed
w("payai-sig-tampered", tampered);
const forged = clone(signed);
forged.agent.key = record.payment.from; // claims to be the payer, signed by someone else
w("payai-sig-forged-payer", forged);
console.log(`fixtures written; ephemeral signer ${acct.address}`);
