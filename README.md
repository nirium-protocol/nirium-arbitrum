# nirium-arbitrum

[![tests](https://github.com/nirium-protocol/nirium-arbitrum/actions/workflows/tests.yml/badge.svg)](https://github.com/nirium-protocol/nirium-arbitrum/actions/workflows/tests.yml)
[![CodeQL](https://github.com/nirium-protocol/nirium-arbitrum/actions/workflows/codeql.yml/badge.svg)](https://github.com/nirium-protocol/nirium-arbitrum/actions/workflows/codeql.yml)
[![npm](https://img.shields.io/npm/v/nirium-arbitrum.svg)](https://www.npmjs.com/package/nirium-arbitrum)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

Pay and charge with x402 on Arbitrum, refuse a payment before it is signed, and keep a receipt that
says what the payment was for.

The chain already shows who paid whom, how much, and when. A Nirium receipt adds what the chain
does not keep: which order a payment was for and which key declared it, signed by the payer and bound
to one specific USDC `Transfer` log. Anyone can check it against Arbitrum with a public RPC and
nothing else from us.

This is [Nirium](https://nirium.xyz) on Arbitrum. Nirium started on Stellar; this repo brings the
same receipt format and the same pre-sign policy contract to Arbitrum One and Arbitrum Sepolia. The code is
the EVM code of [`nirium-avalanche`](https://github.com/nirium-protocol/nirium-avalanche) with
Arbitrum's network table.

## Try it in 30 seconds

Check one of our own test payments against Arbitrum One. You need Node.js 20 or later, and no account or key:

```bash
curl -sO https://raw.githubusercontent.com/nirium-protocol/nirium-arbitrum/main/evidence/2026-12-01/selftest-arbitrum-one-binding.json
npx -y -p nirium-arbitrum nirium-verify-evm selftest-arbitrum-one-binding.json
```

It prints one line per check and ends with `RESULT: VALID`. Change the amount inside the file and it ends with
`RESULT: INVALID`. In a browser: [receipt checker](https://nirium.xyz/arbitrum/explorer) and
[authorized against paid](https://nirium.xyz/arbitrum/compare).

## Status

| Piece | Arbitrum Sepolia | Arbitrum One |
|---|---|---|
| Receipt verifier (`arbitrum/verify-evm-receipt.mjs`) | yes, our selftest receipt | yes, our selftest receipt; fixtures from our own selftest |
| Pre-sign policy (`arbitrum/policy/`) | yes: one payment allowed and paid, the next refused and nothing settled (16 Dec 2026) | not yet |
| Ledger date for a refusal (`arbitrum/verify-evm-seal.mjs`) | yes, the refusal above (16 Dec 2026) | not yet |
| Pay and charge library (`arbitrum/sdk/`) | yes (selftest, 1 Dec 2026) | yes (selftest, 1 Dec 2026) |
| Post-quantum signature on receipts (ML-DSA-65, `arbitrum/pq-registry/`) | yes, registry + one team self-test receipt (8 Dec 2026) | yes, registry + one team self-test receipt (8 Dec 2026) |
| x402 market (`arbitrum/market/`) | offline tests | yes, live at nirium-market-arbitrum.fly.dev (selftest sale, 1 Dec 2026) |

A row says "yes" only once a settled payment's hash is in [`evidence/`](evidence/README.md).
Every payment there is made by the team to test the flow, labeled `selftest`, and is not usage.
Nothing here has had an external audit.

## What is here

| Path | What it does |
|---|---|
| [`docs/payment-binding-v1.md`](docs/payment-binding-v1.md) | The receipt format and what a verifier checks |
| [`docs/decision-receipt-v1.md`](docs/decision-receipt-v1.md) | Decision receipts: a payer-signed record of what the pre-sign policy decided, including payments it refused (DENY, WAIT), which leave nothing on-chain |
| [`docs/receipt-extensions-v1.md`](docs/receipt-extensions-v1.md) | Optional fields both receipts can carry: an attempt id that joins a decision with its payment, refusal codes, the seller's own receipt, a hash of what was received, and payout proofs checked before signing |
| [`vectors/`](vectors/README.md) | Conformance vectors: RFC 8785 canonical form and receipts with the verdict each must get |
| [`arbitrum/verify-evm-core.mjs`](arbitrum/verify-evm-core.mjs) | Checks a receipt against a USDC `Transfer` log (tx hash + block logIndex), the EIP-3009 `AuthorizationUsed` nonce and the payer's signature. The CLI, `verifyReceipt` and a browser run this file |
| [`arbitrum/verify-evm-receipt.mjs`](arbitrum/verify-evm-receipt.mjs) | The command line for it |
| [`arbitrum/verify-evm-seal.mjs`](arbitrum/verify-evm-seal.mjs) | A ledger date for a receipt: checks that a transaction carries its statement, so the record existed by that block. Useful for a refusal, which has no payment on chain |
| [`arbitrum/verify-evm-seller.mjs`](arbitrum/verify-evm-seller.mjs) | Whether the seller's own x402 receipt (EIP-712) was signed by the address you expect, such as the one that was paid |
| [`arbitrum/sdk/compare.mjs`](arbitrum/sdk/compare.mjs) | Authorized against paid: puts a decision receipt, its payment receipt and the transfer on chain side by side and lists what differs |
| [`arbitrum/sdk/`](arbitrum/sdk/README.md) | The library: `x402Serve` to charge, `createX402Fetch` to pay (with an optional policy), `bindReceipt` and `verifyReceipt` |
| [`arbitrum/pq-registry/`](arbitrum/pq-registry/README.md) | `NiriumPqKeyRegistry`: each payer registers, once, sha-256 of its ML-DSA-65 key, so a receipt's post-quantum signature can be tied to the payer |
| [`arbitrum/verify-evm-pq.mjs`](arbitrum/verify-evm-pq.mjs) | The post-quantum check: the ML-DSA-65 signature and the payer's registration (timestamp before the payment) |
| [`arbitrum/policy/`](arbitrum/policy/README.md) | Pre-sign policy: DENY, WAIT, a timeout and every malformed answer sign nothing |
| [`arbitrum/market/`](arbitrum/market/README.md) | x402 market: Arbitrum network conditions (fees, block fill, block time) for $0.01 per query |
| [`arbitrum/demo/`](arbitrum/demo/README.md) | Reference x402 `exact` payment with PayAI as facilitator, then the receipt |
| [`scripts/`](scripts) | Arbitrum Sepolia key setup |
| [`apps/demo/`](apps/demo) | The site at [nirium.xyz/arbitrum](https://nirium.xyz/arbitrum): the receipt checker and the authorized-against-paid page |
| [`evidence/`](evidence/README.md) | The team's test payments, each with its receipt and explorer link |

## Quick start

```bash
npm install nirium-arbitrum
```

```js
import { x402Serve, createX402Fetch, settlementOf, bindReceipt, createRulesPolicy } from "nirium-arbitrum";

app.use(x402Serve({ payTo: "0x...", network: "eip155:421614", routes: { "GET /data": "$0.01" } }));

const pay = createX402Fetch({ signer: account, network: "eip155:421614", maxAmountPerPayment: "10000",
  policy: createRulesPolicy({ maxAmount: "10000" }) });
const res = await pay("https://seller.example/data");
const receipt = await bindReceipt({ tx: settlementOf(res).transaction, network: "eip155:421614", ref: "order-42", signer: account });
```

`x402Serve` runs on your server: Nirium runs nothing in the middle and receives nothing.

## Tests

| Suite | Command | Network |
|---|---|---|
| Verifier core (hash against `node:crypto`, EIP-191, the full check on recorded RPC answers, altered fields) | `cd arbitrum && npm ci && npm run test:verify` | none |
| Verifier, 10 cases against a real Arbitrum One payment (the team's own selftest) | `cd arbitrum && npm ci && bash run-tests.sh` | public Arbitrum One RPC |
| Pre-sign policy | `cd arbitrum && npm ci && npm run test:policy` | none |
| Library | `cd arbitrum && npm ci && npm run test:sdk` | one test reads the public Arbitrum Sepolia RPC |
| Market | `cd arbitrum && npm ci && cd market && npm ci && npm test` | none |

CI runs all of them on every pull request. On 25 Dec 2026 they were 113 tests and 10 live cases, all passing.
The verifier fixtures point at the team's own selftest payment
and are labeled as such: they test the verifier, they are not usage of this project.

## Rules this code follows

- Non-custodial: every key belongs to whoever pays or receives. Nirium never holds one.
- Mainnet payments need an explicit opt-in on the client (`NIRIUM_ALLOW_MAINNET=1` or
  `allowMainnet: true`).
- Settlement is done by PayAI, an independent facilitator. Nirium runs no facilitator.
- Receipts are tamper-evident, not tamper-proof: an edited receipt no longer matches its hash or
  its signature. A receipt does not prove that goods or a service were delivered.
- Keys never go in this repo. The key script writes outside it and refuses to run inside it.

## Security

See [SECURITY.md](SECURITY.md). Please report vulnerabilities privately, not in a public issue.

## License

[Apache-2.0](LICENSE). You can use, change and share this code and its docs. When you share them, changed or not, keep the license and the credit in [NOTICE](NOTICE).
