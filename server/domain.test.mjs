import { test } from 'node:test'
import assert from 'node:assert/strict'
import { example, validate } from './domain.mjs'

test('Una sesión admite de 1 a 1440 minutos enteros', () => {
  const withMinutes = minutes => ({
    ...example,
    sessions: [{ ...example.sessions[0], minutes }]
  })

  for (const minutes of [1, 1440]) {
    assert.equal(validate(withMinutes(minutes)), undefined)
  }
  for (const minutes of [0, 1.5, 1441]) {
    assert.match(validate(withMinutes(minutes)), /duración válida/)
  }
})
