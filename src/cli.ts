#!/usr/bin/env node
import ZkTornadoSDK from './index'

async function main() {
  const args = process.argv.slice(2)
  const sdk = new ZkTornadoSDK({ apiUrl: process.env.ZKT_API_URL })
  const cmd = args[0]
  try {
    if (cmd === 'health') {
      console.log(await sdk.health())
    } else if (cmd === 'contract') {
      console.log(await sdk.getContract())
    } else if (cmd === 'prove') {
      const input = JSON.parse(args[1] || '{}')
      console.log(await sdk.prove(input))
    } else if (cmd === 'verify') {
      const proof = JSON.parse(args[1] || 'null')
      console.log(await sdk.verify(proof))
    } else if (cmd === 'job') {
      const id = args[1]
      if (!id) throw new Error('job id required')
      console.log(await sdk.getJob(id))
    } else {
      console.log('Usage: zktornado <health|contract|prove|verify|job> [payload]')
    }
  } catch (err: any) {
    console.error('Error:', err?.message ?? err)
    process.exit(1)
  }
}

if (require.main === module) {
  main()
}
