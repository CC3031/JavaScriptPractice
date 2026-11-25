
const items = [
  { name: "Apple", category: "Food", quantity: 2, price: 0.50 },
  { name: "Banana", category: "Food", quantity: 5, price: 1.00 },
  { name: "Jeans", category: "Clothing", quantity: 1, price: 40.00 },
  { name: "Shirt", category: "Clothing", quantity: 3, price: 15.00 },
  { name: "Headphones", category: "Electronics", quantity: 1, price: 100.00 }
];

const TAX_RATE = 0.085;

function calculateSubtotal(items) {
  let subtotal = 0;

  for (x=0; x<=items.length - 1; x++) {
    subtotal += items[x].quantity * items[x].price;
  }

  return subtotal;
}

function calculateTax(items) {
  // TODO: Calculate tax
  // Remember: Food items are tax-exempt!

  taxTotal = 0;

    for (x=0; x<=items.length - 1; x++) {
    if (items[x].category != "Food") {
        taxTotal += TAX_RATE * (items[x].price * items[x].quantity);
    }
  }

  return Math.round(taxTotal * 100) / 100;
}

function calculateTotal(items) {
  // TODO: Calculate subtotal + tax
  let subTotal = calculateSubtotal(items);
  let taxTotal = calculateTax(items);

  return Math.round((subTotal + taxTotal) * 100) / 100;

}

console.log("Subtotal:", calculateSubtotal(items).toFixed(2));
console.log("Tax:", calculateTax(items).toFixed(2));
console.log("Total:", calculateTotal(items));

module.exports = {
    calculateSubtotal,
    calculateTax,
    calculateTotal
}