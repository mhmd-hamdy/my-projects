import { parseEmail } from './email.js'

const emailInput = document.getElementById('email')
const nameInput = document.getElementById('name')
const domainInput = document.getElementById('domain')
const addButton = document.getElementById('add')
const cleanButton = document.getElementById('clean')
const message = document.getElementById('message')
const list = document.getElementById('list')
const empty = document.getElementById('empty')

const parsed = []

function showMessage(text, kind) {
  message.textContent = text
  message.className = `message message--${kind}`
}

function render() {
  list.innerHTML = ''
  empty.hidden = parsed.length > 0

  for (const entry of parsed) {
    const row = document.createElement('li')
    row.className = 'entry'

    const address = document.createElement('span')
    address.className = 'entry__address'
    address.textContent = entry.value

    const parts = document.createElement('span')
    parts.className = 'entry__parts'
    parts.textContent = `${entry.name}  ·  ${entry.domain}`

    row.append(address, parts)
    list.append(row)
  }
}

function split() {
  const result = parseEmail(emailInput.value)

  if (!result.ok) {
    nameInput.value = ''
    domainInput.value = ''
    showMessage(result.error, 'error')
    return
  }

  nameInput.value = result.name
  domainInput.value = result.domain
  showMessage('Split into a name part and a domain part', 'ok')

  const alreadyThere = parsed.some((entry) => entry.value === result.value)
  if (!alreadyThere) {
    parsed.unshift(result)
    render()
  }
}

function clean() {
  emailInput.value = ''
  nameInput.value = ''
  domainInput.value = ''
  showMessage('', 'ok')
  emailInput.focus()
}

addButton.addEventListener('click', split)
cleanButton.addEventListener('click', clean)

emailInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') split()
})

render()
