import test from 'node:test'
import assert from 'node:assert/strict'

import { parseEmail } from '../js/email.js'

test('splits a normal address into name and domain', () => {
  assert.deepEqual(parseEmail('mhmd.hamdy@gmail.com'), {
    ok: true,
    value: 'mhmd.hamdy@gmail.com',
    name: 'mhmd.hamdy',
    domain: 'gmail.com',
  })
})

test('trims spaces and lowercases the address', () => {
  const result = parseEmail('   MHMD@Example.COM  ')
  assert.equal(result.ok, true)
  assert.equal(result.value, 'mhmd@example.com')
  assert.equal(result.name, 'mhmd')
  assert.equal(result.domain, 'example.com')
})

test('rejects an address with no @', () => {
  assert.deepEqual(parseEmail('mhmd.example.com'), {
    ok: false,
    error: "There is no '@' in that address",
  })
})

test('rejects a domain with no dot', () => {
  const result = parseEmail('mhmd@localhost')
  assert.equal(result.ok, false)
  assert.equal(result.error, "The domain needs a dot, like 'example.com'")
})

test('rejects an empty name part, a second @ and a trailing dot', () => {
  assert.equal(parseEmail('@example.com').error, "There is nothing before the '@'")
  assert.equal(parseEmail('a@b@example.com').error, "There is more than one '@'")
  assert.equal(parseEmail('mhmd@example.com.').error, 'The domain cannot start or end with a dot')
  assert.equal(parseEmail('mhmd@example..com').error, 'The domain has two dots in a row')
})
