export class FindEmailAPIError extends Error {
  constructor(status, payload) {
    super(payload?.error?.message || 'HTTP ' + status)
    this.name = 'FindEmailAPIError'
    this.status = status
    this.payload = payload
  }
}

export class FindEmailAPI {
  #key
  constructor(apiKey = process.env.FINDEMAILAPI_API_KEY) {
    this.#key = apiKey
  }

  async #request(path, {query, body, auth = true} = {}) {
    const headers = {Accept: 'application/json'}
    if (auth) {
      if (!this.#key) throw new Error('Set FINDEMAILAPI_API_KEY')
      headers.Authorization = 'Bearer ' + this.#key
    }
    if (body) headers['Content-Type'] = 'application/json'
    const params = new URLSearchParams({...query, ch: 'node_sdk'})
    const res = await fetch('https://findemailapi.com/v1/' + path + '?' + params, {
      method: body ? 'POST' : 'GET', headers, body: JSON.stringify(body),
      signal: AbortSignal.timeout(body?.emails || body?.leads ? 120000 : 20000),
      redirect: 'error'
    })
    const payload = await res.json().catch(() => null)
    if (!res.ok || payload?.code !== 'ok') throw new FindEmailAPIError(res.status, payload)
    return payload
  }

  domainHealth(domain) { return this.#request('domain/health', {query:{domain}, auth:false}) }
  disposable(domain) { return this.#request('tools/disposable', {query:{domain}, auth:false}) }
  account() { return this.#request('account') }
  findEmail(firstName, lastName, domain, verify = true) {
    return this.#request('email/find', {body:{first_name:firstName, last_name:lastName, domain, verify}})
  }
  verifyEmail(email) { return this.#request('email/verify', {body:{email}}) }
  bulkVerify(emails) { return this.#request('email/verify/bulk', {body:{emails}}) }
  bulkFind(leads) { return this.#request('email/bulk', {body:{leads}}) }
}
