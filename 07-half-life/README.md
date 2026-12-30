# #7 Half-life → Old dependencies

A radioactive material loses half of itself every half-life. If the half-life is one year, 100 grams become 50 after one year, 25 after two years, 12.5 after three. It never happens all at once. It happens quietly, a little every day.

Dependencies age the same way. The day you install a package, it is fresh. Then new versions come out, functions get renamed, vulnerabilities are found. Your code does not change, but the world around it does. This is the other side of [#2 inertia](../02-inertia): code that stays still is not safe, it is just getting older.

## The example

A small library, `lib/`, in three versions:

| Version | What changed |
|---|---|
| `v1.js` | `greet(name)` |
| `v2.js` | new name `sayHello(name)`; `greet()` still works, but prints a deprecation warning |
| `v3.js` | `greet()` is removed |

`app.js` was written for v1 and calls `greet('Karine')`. The library version is chosen with the `LIB_VERSION` environment variable.

## Run it

```bash
LIB_VERSION=1 node app.js
LIB_VERSION=2 node app.js
LIB_VERSION=3 node app.js
```

Output:

```
Hello, Karine!
```

```
greet() is deprecated, use sayHello() instead
Hello, Karine!
```

```
file:///.../07-half-life/app.js:4
console.log(lib.greet('Karine'));
                ^

TypeError: lib.greet is not a function
```

## What it shows

- **v1 → v2**: the code still works, and the library tells you what to change. The fix is one line.
- **v1 → v3**: no warning, the app just breaks. You missed the message, because you were never on v2.

Library authors usually give a warning before they remove something. But you only see the warning if you update regularly. If you wait, the changes pile up, and one day the upgrade is not one line anymore. It is everything at once.

## The rule

Update small and often. A dependency you have not touched for a long time has already lost a big part of its "freshness", even if nothing looks broken yet.

Tools like `npm outdated` and `npm audit` show which dependencies are getting old.