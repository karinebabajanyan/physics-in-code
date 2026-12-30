const libVersion = process.env.LIB_VERSION;
const lib = await import(`./lib/v${libVersion}.js`);

console.log(lib.greet('Karine'));