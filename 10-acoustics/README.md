# #10 Room acoustics → Same code, different environment

Play the same song in a small room, in a concert hall and in a church. It sounds different every time. The song did not change, the room did. Walls, size and materials change what you hear.

Code runs in "rooms" too: the machine, the operating system, the language settings. In [#1](../01-schrodingers-cat), the room was missing something, and the code crashed. This one is more dangerous: the code works everywhere, with no error, but the result is different.

## The example

`price.js` prints the same price, `1234.5`, in two ways:

- `toLocaleString()` with no arguments uses the format of the machine it runs on
- `toLocaleString('en-US')` always uses the US format

The `LANG` environment variable sets the "room": the language and number format of the machine.

## Run it

```bash
LANG=en_US.UTF-8 node price.js
LANG=de_DE.UTF-8 node price.js
```

Output:

```
Default format: 1,234.5
Explicit en-US: 1,234.5
```

```
Default format: 1.234,5
Explicit en-US: 1,234.5
```

In the US, `,` separates thousands and `.` separates decimals. In Germany, it is the other way around. Both lines mean the same number, one thousand two hundred thirty-four and a half.

The problem starts when this text goes somewhere else. If a German server sends `1.234,5` to a program that reads numbers the US way, it reads `1.234`: about one euro instead of 1234. No crash, no error message, just a wrong price.

## The rule

1. **Say which room you mean.** Pass the locale explicitly, the same way [#5](../05-relativity) passes the time zone.
2. **Keep data as data.** Between programs, send numbers as numbers (for example in JSON: `"price": 1234.5`), not as formatted text. Format only at the end, when you show it to a person.
3. **Test in more than one room.** If the code only ever runs on your machine, you only ever hear one version of the song.

This is the last example of the first season. It ends where [#1](../01-schrodingers-cat) started: the code is the same, the environment is not.