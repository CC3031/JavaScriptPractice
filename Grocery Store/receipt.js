
const items = [
  { name: "Apple", category: "Food", quantity: 2, price: 0.50 },
  { name: "Banana", category: "Food", quantity: 5, price: 1.00 },
  { name: "Jeans", category: "Clothing", quantity: 1, price: 40.00 },
  { name: "Shirt", category: "Clothing", quantity: 3, price: 15.00 },
  { name: "Headphones", category: "Electronics", quantity: 1, price: 100.00 }
];

const TAX_RATE = 0.07;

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

// used AI for this because I wanted to make categorizing flexible
function separateItemsByCategory(items) {
  const groups = {};

  for (const obj of items) {
    const category = obj.category;

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(obj);
  }

  return Object.values(groups);
}
/* Replaced by separateItemsByCategory
function sortByCategory(items) {
  let foodArray = [];
  let clothingArray = [];
  let electronicsArray = [];

  for(x=0; x<=items.length - 1; x++) {
    if (items[x].category == "Food") {
      foodArray.push(items[x]);
    } else if (items[x].category == "Clothing") {
      clothingArray.push(items[x]);
    } else if (items[x].category == "Electronics") {
      electronicsArray.push(items[x]);
    }
  }

  return [foodArray, clothingArray, electronicsArray];
}
*/

function sortAlphabetically(array) {
  return array.sort((a,b) => a.name.localeCompare(b.name));
}

function outputArray(array) {
  console.log(array[0].category);
  array.forEach((a) => {
    console.log(`${a.name} x ${a.quantity} @ $${a.price.toFixed(2)} each = $${(a.quantity * a.price).toFixed(2)}`);
  });
  console.log();
}

function output(label, value) {
  console.log(`${label}: $${value.toFixed(2)}`);
}

function main() {
  /* 
  let [foodArray, clothingArray, electronicsArray] = sortByCategory(items);
  foodArray = sortAlphabetically(foodArray);
  clothingArray = sortAlphabetically(clothingArray);
  electronicsArray = sortAlphabetically(electronicsArray);

  outputArray(foodArray);
  outputArray(clothingArray);
  outputArray(electronicsArray);
  */

  categorizedArray = separateItemsByCategory(items);
  for (arr of categorizedArray) {
    arr = sortAlphabetically(arr);
    outputArray(arr)
  }

  output("Subtotal", calculateSubtotal(items));
  output("Tax", calculateTax(items));
  output("Total", calculateTotal(items));
}

main();

module.exports = {
    calculateSubtotal,
    calculateTax,
    calculateTotal
}