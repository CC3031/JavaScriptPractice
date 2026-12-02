// run with npx jest (or whichever framework you're using)
const {
  calculateSubtotal,
  calculateTax,
  calculateTotal
} = require("./receipt");

const items = [
  { name: "Apple", category: "Food", quantity: 2, price: 0.50 },
  { name: "Banana", category: "Food", quantity: 5, price: 1.00 },
  { name: "Jeans", category: "Clothing", quantity: 1, price: 40.00 },
  { name: "Shirt", category: "Clothing", quantity: 3, price: 15.00 },
  { name: "Headphones", category: "Electronics", quantity: 1, price: 100.00 }
];

describe("Receipt calculations", () => {
  test("calculates subtotal correctly", () => {
    expect(calculateSubtotal(items)).toBe(191.00);
  });

  test("does not charge tax on food items", () => {
    expect(calculateTax(items)).toBe(12.95);
  });

  test("calculates total correctly", () => {
    expect(calculateTotal(items)).toBe(203.95);
  });
});
