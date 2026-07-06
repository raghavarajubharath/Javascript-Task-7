
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 },
];

// 1. Print product names.
console.log("---- Product Names ----");
for (let product of products) {
  console.log(product.name);
}

// 2. Print total bill.
let totalBill = 0;
for (let product of products) {
  totalBill += product.price;
}
console.log("\nTotal Bill (before discount): ₹" + totalBill);

// 3. Search product "Mouse".
console.log("\n---- Search Product: Mouse ----");
let searchResult = null;
for (let product of products) {
  if (product.name === "Mouse") {
    searchResult = product;
    break;
  }
}
if (searchResult) {
  console.log("Found:", searchResult);
} else {
  console.log("Product not found.");
}

// 4. Apply 10% discount.
let discountPercent = 10;
let discountAmount = (totalBill * discountPercent) / 100;
console.log("\nDiscount (10%): ₹" + discountAmount);

// 5. Print the final bill.
let finalBill = totalBill - discountAmount;
console.log("Final Bill (after 10% discount): ₹" + finalBill);