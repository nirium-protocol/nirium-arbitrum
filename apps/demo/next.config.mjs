import { fileURLToPath } from "node:url";

// The repo root, so the app can import the package from ../../arbitrum (file: link, the code of
// this same commit) and the team's receipts from ../../evidence.
const root = fileURLToPath(new URL("../..", import.meta.url));

// The demo lives at nirium.xyz/arbitrum: nirium.xyz rewrites /arbitrum/* to this deployment, so every
// path here starts with /arbitrum. The old address (arbitrum.nirium.xyz/ and /explorer) redirects there.
/** @type {import("next").NextConfig} */
export default {
  basePath: "/arbitrum",
  async redirects() {
    return [
      { source: "/", destination: "https://nirium.xyz/arbitrum", permanent: false, basePath: false },
      { source: "/explorer", destination: "https://nirium.xyz/arbitrum/explorer", permanent: false, basePath: false },
    ];
  },
  turbopack: { root },
  outputFileTracingRoot: root,
  poweredByHeader: false,
};
