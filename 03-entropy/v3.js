function isValidUsername(username) {
    const lettersAndDigits = /^[a-zA-Z0-9]+$/;

    // quick fix: the CEO wants "x"
    if (username === 'x') {
        return true;
    }

    // skip the check for emails for now
    if (username.includes('@')) {
        return true;
    }
    return username.length >= 3 && username.length <= 20 && lettersAndDigits.test(username);
}

console.log(isValidUsername('x'));
console.log(isValidUsername('karine@mail.com'));
console.log(isValidUsername('<script>@'));
console.log(isValidUsername('karine'));
console.log(isValidUsername('ab'));
console.log(isValidUsername('karine!'));