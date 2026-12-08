// Examples as stories: receipts the team anchored on Nirium's Audit Trail, opened by CID so they go
// through the same gateway fetch and CID recomputation as anything a visitor pastes. All of them are
// the team's own test payments and are labeled that way on the page.
export const STORIES = [
  {
    cid: "QmcyUo6W7Bmrn4Vyb2kbTwLwJeHFdeG3Lpg5xPw5v1p3hq",
    title: { en: "The first payment on Arbitrum One", es: "El primer pago en Arbitrum One" },
    text: {
      en: "0.01 USDC on 1 Dec 2026, settled by PayAI with an EIP-3009 authorization; the payer held no ETH. Paid by the team, and every check runs here.",
      es: "0.01 USDC el 1 dic 2026, liquidado por PayAI con una autorización EIP-3009; quien pagó no tenía ETH. Lo pagó el equipo, y aquí corren todas las comprobaciones.",
    },
  },
  {
    cid: "QmXd32EqBugwZbEv1AdGZtL2nStdY4XcwyyQia8uHo3ybh",
    title: { en: "A sale of the x402 market on mainnet", es: "Una venta del market x402 en mainnet" },
    text: {
      en: "A $0.01 query to Nirium's x402 market for Arbitrum network data, on Arbitrum One, paid by the team. The payer signed this receipt for that exact transfer, and every check runs here.",
      es: "Una consulta de $0.01 al market x402 de Nirium por datos de la red de Arbitrum, en Arbitrum One, pagada por el equipo. Quien pagó firmó este recibo para esa transferencia exacta, y aquí corren todas las comprobaciones.",
    },
  },
  {
    cid: "QmXpZYsubuVkYiyx6Ddr6UrP3q1DFNZ17KxYCJYtPU4LXj",
    title: { en: "A post-quantum receipt on Arbitrum One", es: "Un recibo post-cuántico en Arbitrum One" },
    text: {
      en: "A $0.01 payment on Arbitrum One on 8 Dec 2026, paid by the team, whose receipt also carries an ML-DSA-65 (NIST FIPS 204) signature. The payer registered that key on chain before paying; your browser checks both.",
      es: "Un pago de $0.01 en Arbitrum One el 8 dic 2026, pagado por el equipo, cuyo recibo también lleva una firma ML-DSA-65 (NIST FIPS 204). Quien paga registró esa llave en la cadena antes de pagar; tu navegador revisa las dos cosas.",
    },
  },
  {
    cid: "QmQC58GZprJgBnDEDM9NGH9ZVpQCQEmG1DUEDJYhMjDtCd",
    title: { en: "A receipt with a post-quantum signature", es: "Un recibo con firma post-cuántica" },
    text: {
      en: "A $0.01 payment on Arbitrum Sepolia whose receipt also carries an ML-DSA-65 (NIST FIPS 204) signature. The payer registered that key on chain before paying; your browser checks both. Try to break it.",
      es: "Un pago de $0.01 en Arbitrum Sepolia cuyo recibo también lleva una firma ML-DSA-65 (NIST FIPS 204). Quien paga registró esa llave en la cadena antes de pagar; tu navegador revisa las dos cosas. Intenta romperla.",
    },
  },
  {
    cid: "QmcyUo6W7Bmrn4Vyb2kbTwLwJeHFdeG3Lpg5xPw5v1p3hq",
    edit: "amount",
    title: { en: "An edited receipt", es: "Un recibo editado" },
    text: {
      en: "The first Arbitrum One receipt with its amount changed in this page after it was signed. Watch which links break, and why.",
      es: "El primer recibo de Arbitrum One con el monto cambiado en esta página después de firmarse. Mira qué líneas se rompen, y por qué.",
    },
  },
  {
    cid: "QmWMvQ8pcAGs2fojuZvUzxj68VvZfdYYpbR8gqL6j9cCi6",
    title: { en: "A receipt from another network", es: "Un recibo de otra red" },
    text: {
      en: "A payment on Solana devnet. This page recognizes it and sends you to the page that checks Solana.",
      es: "Un pago en devnet de Solana. Esta página lo reconoce y te manda a la que comprueba Solana.",
    },
  },
] as const;
