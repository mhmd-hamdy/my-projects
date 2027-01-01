# Email splitter

Paste an email address and the page splits it into the part before the `@` and the domain
after it. When the address is malformed it says what is wrong instead of quietly filling in
half an answer.

![The email splitter page](docs/screenshot.png)

No build step and no dependencies to install. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## How the parsing works

The whole thing is one pure function, `parseEmail`, in `js/email.js`. It takes the raw input
string and returns either `{ ok: true, value, name, domain }` or `{ ok: false, error }`. It
never throws and never returns half a result.

The checks run in this order, and the first one that fails is the message you see:

1. Not text, or empty after trimming: stop with a prompt to type something.
2. No `@`: "There is no '@' in that address".
3. `@` at position 0: "There is nothing before the '@'".
4. More than one `@`: "There is more than one '@'".
5. A space anywhere before the `@`: rejected.
6. Characters before the `@` outside `a-z 0-9 . _ % + -`: rejected.
7. Nothing after the `@`: rejected.
8. No dot in the domain: "The domain needs a dot, like 'example.com'".
9. A domain starting or ending with a dot: rejected.
10. Two dots in a row in the domain: rejected.
11. Fewer than two characters after the last dot: rejected, which catches `a@b.c`.
12. Characters in the domain outside `a-z 0-9 . -`: rejected.

Input is trimmed and lowercased before any of that, so `  MHMD@Example.COM ` and
`mhmd@example.com` produce the same result.

## Edge cases it handles, and one it does not

| Input | Result |
| --- | --- |
| `mhmd.hamdy@gmail.com` | name `mhmd.hamdy`, domain `gmail.com` |
| `   MHMD@Example.COM  ` | name `mhmd`, domain `example.com` |
| `mhmd@sub.example.co.uk` | name `mhmd`, domain `sub.example.co.uk` |
| `mhmd` | error: no `@` |
| `@example.com` | error: nothing before the `@` |
| `a@b@example.com` | error: more than one `@` |
| `mhmd@localhost` | error: the domain needs a dot |
| `mhmd@example.com.` | error: the domain cannot end with a dot |
| `mhmd@example..com` | error: two dots in a row |
| `mhmd@example.c` | error: the part after the last dot is too short |

It does **not** check whether the address exists, and it is not a full RFC 5322 parser. It
checks shape, not deliverability: `mhmd@example.com` passes even though that address belongs
to nobody. Quoted local parts like `"weird name"@example.com` are rejected, which is a real
address form that this deliberately does not support.

## Tests

```bash
npm test
```

Five `node:test` cases in `test/email.test.js`, run against `parseEmail` directly with no
browser involved: a normal address, trimming and lowercasing, a missing `@`, a domain with no
dot, and a group of malformed shapes.

## Files

```
index.html        the form and the list of splits
css/style.css     page styling
css/bootstrap.min.css       vendored Bootstrap for the form controls
js/bootstrap.bundle.min.js  vendored Bootstrap behaviour
js/email.js       parseEmail: the whole parsing rule set
js/main.js        DOM wiring: read the input, show the result, keep the list
test/email.test.js  node:test cases
favicon.svg
```

`js/main.js` does no parsing of its own. It calls `parseEmail` and renders whatever comes
back, which is why the rules can be tested without a browser.
