// Email splitting, kept as one pure function so it can be tested without a
// browser. It splits an address into its name and domain parts and explains
// what is wrong when it cannot.

const NAME_PATTERN = /^[a-z0-9._%+-]+$/

/**
 * Split an email address into { name, domain }.
 *
 * @param {string} input raw text from the input field
 * @returns {{ok: true, value: string, name: string, domain: string}
 *          | {ok: false, error: string}}
 */
export function parseEmail(input) {
  if (typeof input !== 'string') {
    return { ok: false, error: 'Email must be text' }
  }

  const value = input.trim().toLowerCase()

  if (value === '') {
    return { ok: false, error: 'Type an email address first' }
  }

  const at = value.indexOf('@')

  if (at === -1) {
    return { ok: false, error: "There is no '@' in that address" }
  }

  if (at === 0) {
    return { ok: false, error: "There is nothing before the '@'" }
  }

  if (value.indexOf('@', at + 1) !== -1) {
    return { ok: false, error: "There is more than one '@'" }
  }

  const name = value.slice(0, at)
  const domain = value.slice(at + 1)

  if (/\s/.test(name)) {
    return { ok: false, error: 'The part before the @ contains a space' }
  }

  if (!NAME_PATTERN.test(name)) {
    return {
      ok: false,
      error: 'The part before the @ can only use letters, numbers and . _ % + -',
    }
  }

  if (domain === '') {
    return { ok: false, error: "There is nothing after the '@'" }
  }

  if (!domain.includes('.')) {
    return { ok: false, error: "The domain needs a dot, like 'example.com'" }
  }

  if (domain.startsWith('.') || domain.endsWith('.')) {
    return { ok: false, error: 'The domain cannot start or end with a dot' }
  }

  if (domain.includes('..')) {
    return { ok: false, error: 'The domain has two dots in a row' }
  }

  const tld = domain.slice(domain.lastIndexOf('.') + 1)

  if (tld.length < 2) {
    return { ok: false, error: 'The part after the last dot is too short' }
  }

  if (!/^[a-z0-9.-]+$/.test(domain)) {
    return { ok: false, error: 'The domain can only use letters, numbers, dots and dashes' }
  }

  return { ok: true, value, name, domain }
}
