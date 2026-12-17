import test from 'node:test'
import assert from 'node:assert/strict'
import {FindEmailAPI} from './index.js'

test('public checks omit credentials, bulk requests preserve input and errors', async t => {
  const api = new FindEmailAPI('fixture')
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    calls.push({url, ...opts})
    return calls.length < 3 ? Response.json({code:'ok',data:{}}) :
      Response.json({error:{message:'Insufficient credits'}},{status:402})
  })
  await api.domainHealth('example.org')
  assert.equal(calls[0].headers.Authorization, undefined)
  await api.bulkVerify(['a@example.org'])
  assert.equal(calls[1].headers.Authorization,'Bearer fixture')
  assert.deepEqual(JSON.parse(calls[1].body),{emails:['a@example.org']})
  await assert.rejects(api.account(), {status:402})
  await assert.rejects(new FindEmailAPI('').account(), /API_KEY/)
})
