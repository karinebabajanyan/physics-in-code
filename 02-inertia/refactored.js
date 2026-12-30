const VAT_RATE = 0.2;

function calculatePriceWithVat(price) {
    return price + (price * VAT_RATE);
}

function calculateCartTotal(prices) {
    const subtotal = prices.reduce((acc, cur) => acc + cur, 0);
    return calculatePriceWithVat(subtotal);
}

function formatReceipt(total) {
    return `Total: ${total} (incl. ${VAT_RATE * 100}% VAT)`;
}

console.log(calculatePriceWithVat(100));
const total = calculateCartTotal([100, 50]);
console.log(formatReceipt(total));