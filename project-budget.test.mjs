import { test } from 'node:test'
import assert from 'node:assert/strict'
import { budgetBalance } from './project-budget.js'

test('El saldo descuenta la sesión de un presupuesto en horas', () => {
  assert.deepEqual(budgetBalance(2, 30), { remaining: 91, exceeded: 0 })
  assert.deepEqual(budgetBalance(1.5, 60), { remaining: 30, exceeded: 0 })
})

test('El presupuesto agotado y el excedido se distinguen', () => {
  assert.deepEqual(budgetBalance(2, 120), { remaining: 0, exceeded: 0 })
  assert.deepEqual(budgetBalance(2, 150), { remaining: 0, exceeded: 30 })
})
