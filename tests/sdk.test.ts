import { describe, it, expect, beforeEach } from 'vitest'
import nock from 'nock'
import ZkTornadoSDK from '../src/index'

describe('ZkTornadoSDK', () => {
  const api = 'http://localhost:4000'
  beforeEach(() => nock.cleanAll())

  it('fetches health', async () => {
    nock(api).get('/health').reply(200, { status: 'ok' })
    const sdk = new ZkTornadoSDK({ apiUrl: api })
    const h = await sdk.health()
    expect(h).toEqual({ status: 'ok' })
  })

  it('gets contract', async () => {
    nock(api).get('/contract').reply(200, { address: 'ABC', verified: true })
    const sdk = new ZkTornadoSDK({ apiUrl: api })
    const c = await sdk.getContract()
    expect(c.address).toBe('ABC')
    expect(c.verified).toBe(true)
  })
})
