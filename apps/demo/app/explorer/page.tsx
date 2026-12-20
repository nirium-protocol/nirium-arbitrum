import type { Metadata } from "next";
import { Explorer } from "./Explorer";

// Its own link preview: a child openGraph replaces the layout's, so the image is listed again.
export const metadata: Metadata = {
  title: "Receipt explorer · Nirium on Arbitrum",
  openGraph: {
    type: "website",
    siteName: "Nirium",
    url: "https://nirium.xyz/arbitrum/explorer",
    title: "Receipt explorer · Nirium on Arbitrum",
    description: "Paste a receipt's CID and check it against Arbitrum, in your browser.",
    images: [{ url: "https://nirium.xyz/og/arbitrum/explorer?v=4", width: 1200, height: 630, alt: "Nirium on Arbitrum: a receipt signed by whoever pays, checked against Arbitrum in the browser" }],
  },
  twitter: { card: "summary_large_image", title: "Receipt explorer · Nirium on Arbitrum", description: "Paste a receipt's CID and check it against Arbitrum, in your browser.", images: ["https://nirium.xyz/og/arbitrum/explorer?v=4"] },
};

export default function ExplorerPage() {
  return <Explorer />;
}
