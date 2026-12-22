# Evidence

The team's own test payments on Arbitrum, each with its payer-signed receipt and an explorer link.
Every one is labeled `selftest`: they test the flow and are not usage.

Check any receipt against the chain:

```bash
cd arbitrum && npm ci && node verify-evm-receipt.mjs ../evidence/<date>/<file>-binding.json
```

Exit code 0 means valid, 1 means a check failed, 2 means bad input.

| Date | Network | What | Transaction | Receipt |
|---|---|---|---|---|
| 2026-12-01 | Arbitrum Sepolia | SDK selftest: x402Serve + createX402Fetch with a rules policy, 0.01 USDC, PayAI settles, payer-signed receipt | [`0xd423c455…`](https://sepolia.arbiscan.io/tx/0xd423c45515056525b4f65dfc3b0bb03c4bce38b44163d4bed388fd5610b7728d) | [`2026-12-01/selftest-arbitrum-sepolia-binding.json`](2026-12-01/selftest-arbitrum-sepolia-binding.json) |
| 2026-12-01 | Arbitrum One | SDK selftest: x402Serve + createX402Fetch with a rules policy, 0.01 USDC, PayAI settles, payer-signed receipt | [`0x47be2a4a…`](https://arbiscan.io/tx/0x47be2a4a11393614a83968360dc350a6ca158766c3122da40ae38bd057583509) | [`2026-12-01/selftest-arbitrum-one-binding.json`](2026-12-01/selftest-arbitrum-one-binding.json) |
| 2026-12-01 | Arbitrum One | Market selftest: one $0.01 query to nirium-market-arbitrum.fly.dev bought by the team; the sale went to the market-only payTo | [`0x2846e324…`](https://arbiscan.io/tx/0x2846e3245bc6262a400228108651cb65c696c6d9ea814010da562ab1b3944ded) | [`2026-12-01/selftest-arbitrum-one-market-binding.json`](2026-12-01/selftest-arbitrum-one-market-binding.json) |
| 2026-12-08 | Arbitrum Sepolia | Post-quantum receipt selftest: `NiriumPqKeyRegistry` deployed ([`0x64b30e4d…`](https://sepolia.arbiscan.io/tx/0x64b30e4d454882ac849b753eb6fa9703662707d1e59dd59fb8013b350d652044)), the payer registered its ML-DSA-65 key ([`0xa87bcd93…`](https://sepolia.arbiscan.io/tx/0xa87bcd93537509f3180a49e8a8c711a7f30b37a8cedb4645a80426119c983292)), paid 0.01 USDC and bound a receipt with `pq`; `verifyReceipt --require-pq` VALID. Altered copies (a flipped `pq` byte, another key, the registered key on an older payment) are INVALID | [`0x78a58a48…`](https://sepolia.arbiscan.io/tx/0x78a58a484123d7a54454dd755eabdbd1a6f2e983afcc2b3e91e074c591a91245) | [`2026-12-08/arbitrum-sepolia-pq-binding.json`](2026-12-08/arbitrum-sepolia-pq-binding.json) |
| 2026-12-08 | Arbitrum One | Post-quantum receipt selftest: `NiriumPqKeyRegistry` deployed ([`0xf0c8fc62…`](https://arbiscan.io/tx/0xf0c8fc6258c4726ff2f2b78618957db706aa918946d6e15c832b66fc73488cc2), code checked against the artifact), the payer registered its ML-DSA-65 key ([`0x67495601…`](https://arbiscan.io/tx/0x674956015c54838189e5e20ece832277e6b54115e07b30d447cc774e82e537e6)), paid 0.01 USDC of team funds to the team's payTo and bound a receipt with `pq`; `verifyReceipt --require-pq` VALID. Altered copies (a flipped `pq` byte, another key, the registered key on the 1 Dec payment) are INVALID | [`0x4dcdfdc9…`](https://arbiscan.io/tx/0x4dcdfdc9440891eccc2294dbff938dcbf5a9314ce90db9463d08e10665abb16e) | [`2026-12-08/arbitrum-one-pq-binding.json`](2026-12-08/arbitrum-one-pq-binding.json) |
| 2026-12-16 | Arbitrum Sepolia | Ledger date and comparison selftest: a policy allowed 0.01 USDC and it was paid, and `compareReceipts` finds no difference between the [decision](2026-12-16/allowed-decision.json), the receipt and the transfer. Then a lower limit [refused](2026-12-16/denied-decision.json) the next payment: nothing settled with its nonce, and [`0xf9f68c60…`](https://sepolia.arbiscan.io/tx/0xf9f68c60304e0dc0ff3634b5a7040aa04eea9e8f4e02fb2d613e258865634253) dates the refusal to 2026-12-16T19:47:10Z | [`0x7df80ff5…`](https://sepolia.arbiscan.io/tx/0x7df80ff56be734ca071fe783f45797d8cb184e984082e0741647c1dbdb682dd1) | [`2026-12-16/payment-binding.json`](2026-12-16/payment-binding.json) |

## In another team's repository

Not a payment and not a payer-signed receipt, so it is kept apart from the table above.

**Solvent Guard, 2026-12-22.** [leschk48-ux/solvent-guard-arbitrum#2](https://github.com/leschk48-ux/solvent-guard-arbitrum/pull/2),
written by us, was merged by its owner. It lets the owner record the state of the spending log on chain, and
optionally publish the log entries through Nirium. It is off unless the owner runs it.

We then ran the merged code (`3ccbd10`) on Arbitrum Sepolia with our own test key and the output of the project's
offline demo. This is a team selftest, not usage by Solvent Guard. The contract belongs to our test key for good, so
the project has to deploy its own.

| Step | Transaction | Record |
|---|---|---|
| Contract [`0x807dD922…`](https://sepolia.arbiscan.io/address/0x807dD92200a75Ad1E8E9Ea2065dd881d7A556a7c): entries 1 to 4 | [`0xad9e6d1c…`](https://sepolia.arbiscan.io/tx/0xad9e6d1c012daa1227f59e697da687e5977895d934d55b5e68c83dc9ad41939b) | [`QmP1d8r8…`](https://nirium.xyz/verify?cid=QmP1d8r89DgnVu5aqy5W5r8dqjAcekYWyrCDeEtN2qbMke) |
| Entry 5, only its SHA-256 published | [`0x2ee6f688…`](https://sepolia.arbiscan.io/tx/0x2ee6f688dc1cd77b7dacc45b8b58dbe46911519ef3302ba4f8d61cfcb2d3e443) | [`QmUBNqS1…`](https://nirium.xyz/verify?cid=QmUBNqS1GAoFQbzoVPourrRiL4cc2KirVm1WUndP7RBoUr), data in [`checkpoint-5.json`](2026-12-22/checkpoint-5.json) |

The project's own `--verify` accepts [`ledger.jsonl`](2026-12-22/ledger.jsonl). In
[`rewritten.jsonl`](2026-12-22/rewritten.jsonl), entry 3 was changed from `deny` to `allow` and every hash
recomputed: the log alone still passes, and against the anchor at entry 4 it fails. The two published records carry no
Nirium signature; the owner's transaction is what signs them.
