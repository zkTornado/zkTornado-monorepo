# SDK: Architecture

The SDK provides a typed client to interact with the `api` service (HTTP) and small Solana helper utilities for common on-chain tasks (account queries, transaction skeletons).

It is intentionally lightweight — heavy operations like proof generation should remain in `noir-pipeline` and workers.
