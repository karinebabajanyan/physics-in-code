const meetingStart = new Date('2026-12-30T21:30:00Z');
console.log(`Day on this server: ${meetingStart.getDate()}`);
console.log(`Meeting in Yerevan: ${meetingStart.toLocaleString('en-GB', { timeZone: 'Asia/Yerevan' })}`);