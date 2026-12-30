# #5 Relativity → Time zones

In Einstein's relativity, there is no single clock for the whole universe. Two observers can measure the same event and get different times. Neither of them is wrong: time depends on where you look from. To compare results, physicists agree on a shared frame of reference.

Software has the same problem on a smaller scale. One moment in time looks different on servers and users in different time zones. The shared frame of reference here is **UTC**.

## The example

A person in Yerevan has a meeting on **31 December at 01:30**. Yerevan is UTC+4, so in UTC the meeting is on **30 December at 21:30**. The server is in London, which is UTC+0 in winter.

`meeting-date.js` stores the meeting once, in UTC, and shows it in two ways:

- `getDate()` gives the day in the time zone of the machine the code runs on
- `toLocaleString()` with `timeZone: 'Asia/Yerevan'` gives the time in the user's time zone, on any machine

## Run it

The `TZ` variable tells Node which time zone the "machine" is in. This way, one computer can act as two:

```bash
TZ=Europe/London node meeting-date.js
TZ=Asia/Yerevan node meeting-date.js
```

Output:

```
Day on this server: 30
Meeting in Yerevan: 31/12/2026, 01:30:00
Day on this server: 31
Meeting in Yerevan: 31/12/2026, 01:30:00
```

Same moment, same code, two different days. On the London server, the meeting is on the 30th. If a calendar or a report uses the server's local time, the person in Yerevan sees the wrong day and can miss the meeting.

The second line does not change, because the time zone is given explicitly. It does not depend on where the server is.

## The rule

1. **Store** time in UTC (the `Z` at the end of `2026-12-30T21:30:00Z`)
2. **Show** time in the user's time zone, and say which one explicitly
3. Do not trust the server's local time. You do not always know where the server is, and it can move.

Like in physics: every observer has their own clock, so everyone agrees on one frame of reference first.