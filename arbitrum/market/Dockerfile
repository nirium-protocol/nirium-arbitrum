# Image for the Arbitrum x402 market. Build context: the repository root.
#   fly deploy -c fly.market.toml --remote-only   (from the repository root)
FROM node:24-slim
ENV NODE_ENV=production
WORKDIR /app/arbitrum
# The market uses the nirium-arbitrum package from the folder above (file:..).
COPY arbitrum/package.json arbitrum/package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY arbitrum/sdk ./sdk
COPY arbitrum/policy ./policy
COPY arbitrum/verify-evm-core.mjs arbitrum/verify-evm-pq.mjs arbitrum/verify-evm-seal.mjs arbitrum/verify-evm-seller.mjs arbitrum/verify-evm-receipt.mjs ./
COPY arbitrum/market/package.json arbitrum/market/package-lock.json ./market/
WORKDIR /app/arbitrum/market
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY arbitrum/market/data.mjs arbitrum/market/server.mjs arbitrum/market/geo.mjs ./
USER node
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server.mjs"]
