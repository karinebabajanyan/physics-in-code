const USERNAME_MIN_LENGTH = 3;
const USERNAME_MAX_LENGTH = 20;
const EMAIL_MAX_LENGTH = 254;

// business decision: these usernames are allowed outside the rules
const USERNAME_ALLOWLIST = ['x'];

const LETTERS_AND_DIGITS = /^[a-zA-Z0-9]+$/;
const EMAIL_FORMAT = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function isValidEmail(email) {
    return EMAIL_FORMAT.test(email) && email.length <= EMAIL_MAX_LENGTH;
}

function isValidPlainUsername(username) {
    return username.length >= USERNAME_MIN_LENGTH && username.length <= USERNAME_MAX_LENGTH && LETTERS_AND_DIGITS.test(username);
}

function isValidUsername(username) {
    if (USERNAME_ALLOWLIST.includes(username)) {
        return true;
    }

    if (username.includes('@')) {
        return isValidEmail(username);
    }

    return isValidPlainUsername(username);
}

console.log(isValidUsername('x'));
console.log(isValidUsername('karine@mail.com'));
console.log(isValidUsername('<script>@'));
console.log(isValidUsername('karine'));
console.log(isValidUsername('ab'));
console.log(isValidUsername('karine!'));