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
