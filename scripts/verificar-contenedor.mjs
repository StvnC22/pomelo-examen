import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { setTimeout } from 'node:timers/promises'

const root = 'http://127.0.0.1:3001'
const projectId = randomUUID()
const sessionId = randomUUID()
const fixture = {
  projects: [{ id: projectId, name: 'Biblioteca Docker', budget: 2, color: '#257262' }],
  sessions: [{ id: sessionId, projectId, date: new Date().toISOString().slice(0, 10), minutes: 30, note: 'Diseño Docker' }]
}

async function ready() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const response = await fetch(root, { signal: AbortSignal.timeout(1500) }).catch(() => null)
    if (response?.ok) return
    await setTimeout(1000)
  }
  throw new Error('El contenedor no respondió')
}

await ready()
const first = await fetch(root + '/api/workspace')
assert.equal(first.status, 200)
const { revision } = await first.json()
const cookie = first.headers.getSetCookie()[0].split(';')[0]
const saved = await fetch(root + '/api/workspace', {
  method: 'PUT',
  headers: { cookie, 'content-type': 'application/json' },
  body: JSON.stringify({ revision, data: fixture })
})
assert.equal(saved.status, 200)
assert.deepEqual((await saved.json()).data, fixture)
console.log('Sesión guardada en Supabase:', sessionId, 'proyecto:', projectId, '30 min')

execFileSync('docker', ['restart', 'pomelo-examen'], { stdio: 'inherit' })
await ready()
const read = await fetch(root + '/api/workspace', { headers: { cookie } })
assert.equal(read.status, 200)
assert.deepEqual(await read.json(), { revision: revision + 1, data: fixture })
console.log('Sesión recuperada tras reiniciar el contenedor:', sessionId)
