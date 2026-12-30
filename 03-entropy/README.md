# #3 Entropy → Technical debt

The second law of thermodynamics: the entropy of an isolated system never goes down (ΔS ≥ 0). If you leave a system alone, it does not become more ordered. To bring order back, you need energy from outside.

Code is the same. Nobody writes bad code on purpose. But small things add up: a quick fix, a skipped check, a broken rule, a "we will clean it later". Each one adds a little disorder.

## The example

One function, `isValidUsername(username)`, and its history. Each version adds one small, "reasonable" change:

| File | What changed | Source of disorder |
|---|---|---|
| `v1.js` | 3–20 characters, only letters and digits | (clean) |
| `v2.js` | The CEO wants the username `x` → a special `if` | a quick fix |
| `v3.js` | Emails are allowed → the character check is skipped if there is `@` | a skipped check |
| `v4.js` | Emails can be too long → `254` added inline, with a TODO | a broken rule, "we will clean it later" |
| `cleaned.js` | Named constants, an explicit allowlist, a real email check, small functions | energy |

## Run it

```bash
node v4.js
node cleaned.js
```

Both files check the same six usernames:

| Username | `v4.js` | `cleaned.js` |
|---|---|---|
| `x` | true | true |
| `karine@mail.com` | true | true |
| `<script>@` | **true** | **false** |
| `karine` | true | true |
| `ab` | false | false |
| `karine!` | false | false |

Only one line is different, and it is the dangerous one. In `v4.js`, `<script>@` is a "valid" username, because the check was skipped for anything with `@`. If this username is shown on a page without output encoding, it is an XSS risk.

Note: input validation is not the main defense against XSS. Output encoding is. But a skipped check removes one layer of protection, and nobody notices.

## The energy

`cleaned.js` did not add new features. It kept every business decision (the CEO still gets `x`, emails still work) and only brought order back:

- magic numbers → `USERNAME_MIN_LENGTH`, `USERNAME_MAX_LENGTH`, `EMAIL_MAX_LENGTH`
- a hidden `if` → `USERNAME_ALLOWLIST`
- a skipped check → `isValidEmail()` with a real format check
- one function that does everything → three small functions with clear names

Clean code is not a goal you reach once. It is work you do every day.