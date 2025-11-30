import axios, { AxiosInstance } from 'axios'
import { z } from 'zod'

export type SDKOptions = {
  apiUrl?: string
  timeoutMs?: number
  apiKey?: string
}

const JobStatusSchema = z.object({
  id: z.string(),
  status: z.string(),
  result: z.any().nullable(),
})

export type JobStatus = z.infer<typeof JobStatusSchema>

export class ZkTornadoSDK {
  private api: AxiosInstance

  constructor(private opts: SDKOptions = {}) {
    const baseURL = opts.apiUrl ?? process.env.ZKT_API_URL ?? 'http://localhost:4000'
    this.api = axios.create({ baseURL, timeout: opts.timeoutMs ?? 10_000 })
    this.api.interceptors.request.use((config) => {
      if (opts.apiKey) config.headers = { ...(config.headers ?? {}), Authorization: `Bearer ${opts.apiKey}` }
      return config
    })
  }

  async health() {
    const res = await this.api.get('/health')
    return res.data
  }

  async getContract() {
    const res = await this.api.get('/contract')
    return res.data
  }

  async prove(input: Record<string, unknown>) {
    const schema = z.object({ input: z.record(z.any()) }).or(z.record(z.any()))
    const validated = schema.parse(input)
    const res = await this.api.post('/zk/prove', validated)
    return res.data
  }

  async verify(proof: unknown) {
    const res = await this.api.post('/zk/verify', { proof })
    return res.data
  }

  async getJob(id: string): Promise<JobStatus> {
    const res = await this.api.get(`/jobs/${encodeURIComponent(id)}`)
    const parsed = JobStatusSchema.parse(res.data)
    return parsed
  }
}

export default ZkTornadoSDK
