function isValidUsername(username) {
    const lettersAndDigits = /^[a-zA-Z0-9]+$/;

    return username.length >= 3 && username.length <= 20 && lettersAndDigits.test(username);
}

console.log(isValidUsername('karine'));
console.log(isValidUsername('ab'));
console.log(isValidUsername('karine!'));