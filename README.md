# zkTornado SDK 
![zkTornado Banner](public/banner.jpg)


TypeScript SDK for interacting with zkTornado services and helpful Solana utilities.

Quickstart

1. Install:

```powershell
cd sdk
corepack enable; corepack prepare pnpm@latest --activate
pnpm install
pnpm run build
```

2. Use from Node.js:

```ts
import ZkTornadoSDK from '@zktornado/sdk'
const sdk = new ZkTornadoSDK({ apiUrl: 'http://localhost:4000' })
await sdk.health()
```

3. CLI:

```powershell
node dist/cli.js health
node dist/cli.js contract
node dist/cli.js prove '{"input":{"x":3}}'
```

Design

- Strict TypeScript library (`strict: true`).
- Uses `axios` with sensible timeout and optional `apiKey` header.
- Includes small Solana helpers for account queries.

Testing

Run unit tests (Vitest):

```powershell
pnpm run test
```

Publishing

Update `package.json` and publish to npm or your internal registry. CI contains a template for build/test.
