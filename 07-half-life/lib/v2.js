export function greet(name) {
    console.warn('greet() is deprecated, use sayHello() instead');
    return sayHello(name);
}

export function sayHello(name) {
    return `Hello, ${name}!`;
}
