const serverBDriftMs = Number(process.env.SERVER_B_DRIFT_MS);

const ORDER_REAL_TIME = new Date('2026-12-30T10:00:00Z').getTime();
const PAYMENT_REAL_TIME = ORDER_REAL_TIME + 1000;

function readServerClock(realTime, driftMs) {
    return new Date(realTime + driftMs);
}

const events = [
    { title: 'Order created', server: 'A', recordedAt: readServerClock(ORDER_REAL_TIME, 0) },
    { title: 'Payment received', server: 'B', recordedAt: readServerClock(PAYMENT_REAL_TIME, serverBDriftMs) },
];

events.sort((a, b) => a.recordedAt - b.recordedAt);

events.forEach((event) => {
    console.log(`${event.recordedAt.toISOString()} [server ${event.server}] ${event.title}`);
});