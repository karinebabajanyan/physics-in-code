function calculatePriceWithVat(price) {
    return price + (price * 0.2);
}

function calculateCartTotal(prices) {
    const subtotal = prices.reduce((acc, cur) => acc + cur, 0);
    return subtotal + (subtotal * 0.2);
}

function formatReceipt(total) {
    return `Total: ${total} (incl. 20% VAT)`;
}

console.log(calculatePriceWithVat(100));
const total = calculateCartTotal([100, 50]);
console.log(formatReceipt(total));