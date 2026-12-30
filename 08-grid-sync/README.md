# #8 Power grid synchronization → Server clock sync

In a power grid, every generator must spin at the same frequency (50 Hz in Armenia and Europe) and stay in step with the others. If one generator drifts, even a little, it fights against the rest of the grid. That is why grid operators keep all generators synchronized all the time.

Servers have clocks too, and these clocks drift. A few milliseconds a day is normal; after some days without sync, it can be seconds. [#5](../05-relativity) was about how to *show* time to people in different time zones. This one is about something more basic: do the servers even agree on what time it is?

## The example

A user creates an order on server A, and pays one second later on server B. Server A's clock is correct. Server B's clock drifts, and how much is set with the `SERVER_B_DRIFT_MS` environment variable.

`events.js` records both events with their own server's clock, sorts them by time, like a log or a report would, and prints them.

## Run it

Server B is 2 seconds behind:

```bash
SERVER_B_DRIFT_MS=-2000 node events.js
```

```
2026-12-30T09:59:59.000Z [server B] Payment received
2026-12-30T10:00:00.000Z [server A] Order created
```

The clocks are synchronized:

```bash
SERVER_B_DRIFT_MS=0 node events.js
```

```
2026-12-30T10:00:00.000Z [server A] Order created
2026-12-30T10:00:01.000Z [server B] Payment received
```

With the drift, the system says the user paid **before** the order existed. Nobody did anything wrong, the code has no bug, but the history is impossible. Reports, audit logs and checks like "is this order paid?" can all give wrong answers.

## How real systems handle it

- **Sync the clocks.** Servers use NTP (Network Time Protocol) to keep their clocks close to a shared reference, like generators following the grid frequency.
- **Do not trust timestamps from different machines for strict order.** Even with NTP, a small drift is always there. When the order of events really matters, use one source: one database that sets the time, or a sequence number that only goes up.

The grid works because every generator agrees on one rhythm. Distributed systems work the same way.