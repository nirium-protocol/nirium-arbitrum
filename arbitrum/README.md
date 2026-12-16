# nirium-arbitrum

Pay and charge with x402 on Arbitrum, refuse a payment before it is signed, and keep a payer-signed
receipt bound to the exact USDC `Transfer` log.

The chain already shows who paid whom, how much and when. The receipt adds what the chain does
not keep: which order the payment was for and who declared it. Anyone can check it against Arbitrum
with a public RPC. Part of [Nirium](https://nirium.xyz). Source, tests and the team's test
payments: [nirium-arbitrum](https://github.com/nirium-protocol/nirium-arbitrum).

```js
import { x402Serve, createX402Fetch, settlementOf, bindReceipt, verifyReceipt, createRulesPolicy } from "nirium-arbitrum";

// Charge for your own API. Runs on your server: Nirium runs nothing in the middle.
app.use(x402Serve({ payTo: "0x...", network: "eip155:421614", routes: { "GET /data": "$0.01" } }));

// Pay, with a policy: a payment it refuses is never signed.
const pay = createX402Fetch({ signer: account, network: "eip155:421614", maxAmountPerPayment: "10000",
  policy: createRulesPolicy({ maxAmount: "10000" }) });
const res = await pay("https://seller.example/data", { headers: { "X-Nirium-Ref": "order-42" } });

// A payer-signed receipt bound to the transfer, and its check against the chain.
const receipt = await bindReceipt({ tx: settlementOf(res).transaction, network: "eip155:421614", ref: "order-42", signer: account });
const { ok } = await verifyReceipt(receipt);
```

`account` is a viem account for the payer's own key. Networks: Arbitrum Sepolia (`eip155:421614`) and
Arbitrum One (`eip155:42161`, needs `allowMainnet: true`). `x402Serve` needs `express` (4.22.3+ or
5.3.0+) in your app. Settlement is done by PayAI, an independent x402 facilitator.

| Import | What it is |
|---|---|
| `nirium-arbitrum` | `x402Serve`, `createX402Fetch`, `settlementOf`, `bindReceipt`, `verifyReceipt`, `createRulesPolicy` |
| `nirium-arbitrum/policy` | The pre-sign policy gate (decodes what is about to be signed, asks your policy, signs only on a bound ALLOW) |
| `nirium-arbitrum/policy/rules` | A small reference policy engine: max amount, approval line, allowlists, a refusal code on every DENY/WAIT, and an optional payout-proof check (`payToProof`) |
| `nirium-arbitrum/policy/payto-proof` | `checkPayToProof`: is this payTo one the seller publishes (draft x402 Payout Proofs, DNS and well-known file)? |
| `nirium-arbitrum/receipt` | `bindReceipt` and `verifyReceipt` on their own, without the Express middleware |
| `nirium-arbitrum/decision` | Decision receipts: `bindDecision`, `verifyDecision`, `collectDecisions` (also exported from `nirium-arbitrum`) |
| `nirium-arbitrum/verify` | The receipt verifier as a library. No Node-only code, so it runs in Node and in the browser |
| `nirium-arbitrum/pq` | Post-quantum signature on receipts: pqKeygen, registerPqKey, attestPq (also exported from nirium-arbitrum) |
| `nirium-arbitrum/verify/pq` | The post-quantum checks on their own, browser-safe |

Check a receipt from the command line:

```bash
npx -p nirium-arbitrum nirium-verify-evm receipt.json
# with what you received: the seller's receipt and the response body
npx -p nirium-arbitrum nirium-verify-evm receipt.json --seller-receipt seller.json --response-body body.bin
```

Exit code 0 means valid, 1 means a check failed, 2 means bad input.

## Post-quantum signature

A receipt can also carry an ML-DSA-65 (NIST FIPS 204) signature over the same statement the payer
signs with EIP-191. The payer registers sha-256 of that key once, from its own address, in
`NiriumPqKeyRegistry` (Arbitrum Sepolia `0xe0f1d7596D52A6D72b53dA4276485fADc3991587`; Arbitrum One `0x0bB3cF655014425F612CaC0E8637082743878760`); the verifier
accepts the key only if it was registered before the payment, by block timestamp: on Arbitrum `block.number` inside a contract is the Ethereum block, so the registry's block number cannot be compared with the payment's Arbitrum block.

```js
import { pqKeygen, registerPqKey, bindReceipt, verifyReceipt } from "nirium-arbitrum";

const pq = pqKeygen();               // keep pq.seed safe: it rebuilds the key pair
await registerPqKey({ account, publicKey: pq.publicKey, network: "eip155:421614" }); // once, ever
const receipt = await bindReceipt({ tx, network: "eip155:421614", ref: "order-42", signer: account, pqSigner: pq });
const { ok } = await verifyReceipt(receipt, { requirePq: true });
```

`npx -p nirium-arbitrum nirium-verify-evm receipt.json --require-pq` does the same from the command
line. It protects the receipt, not the payment (the payment stays signed with secp256k1). The
ML-DSA check runs in the verifier, not in a contract: Arbitrum has no ML-DSA precompile yet.

Receipts are tamper-evident, not tamper-proof, and they do not prove that goods or a service
were delivered. Non-custodial: every key stays with whoever pays or receives. No external audit
yet. Report security problems privately: [SECURITY.md](https://github.com/nirium-protocol/nirium-arbitrum/blob/main/SECURITY.md).

License: Apache-2.0
