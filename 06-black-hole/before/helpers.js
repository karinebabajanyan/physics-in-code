export function formatDate(date) {
    return date.toLocaleDateString('en-GB', { timeZone: 'Asia/Yerevan' });
}

console.log('Connecting to DB...');

export function saveUser(user) {
    console.log(`Saving to DB: ${user}`);
}

console.log('Loading email templates...');

export function sendEmail(email) {
    console.log(`Sending email to: ${email}`);
}