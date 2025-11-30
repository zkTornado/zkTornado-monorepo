import { Connection, PublicKey } from '@solana/web3.js'

export function makeConnection(rpcUrl?: string, timeoutMs = 10_000) {
  const url = rpcUrl ?? process.env.SOLANA_RPC_URL ?? 'https://api.devnet.solana.com'
  // Connection will not have built-in request timeout; callers should manage timeouts
  return new Connection(url, { commitment: 'confirmed' })
}

export async function getAccountInfo(address: string, rpcUrl?: string) {
  const conn = makeConnection(rpcUrl)
  const pub = new PublicKey(address)
  const acct = await conn.getAccountInfo(pub)
  return {
    exists: !!acct,
    lamports: acct?.lamports ?? 0,
  }
}
