
let account = {
  name: "Bharath",
  balance: 50000,
};

// 1. Deposit ₹10,000.
account.balance += 10000;
console.log("After Deposit of ₹10,000, Balance:", account.balance);

// 2. Withdraw ₹5,000.
account.balance -= 5000;
console.log("After Withdrawal of ₹5,000, Balance:", account.balance);

// 3. Print current balance.
console.log("\nCurrent Balance: ₹" + account.balance);

// 4. Check balance is below ₹20,000.
if (account.balance < 20000) {
  console.log("Alert: Balance is below ₹20,000!");
} else {
  console.log("Balance is healthy (₹20,000 or above).");
}

// 5. Print account details.
console.log("\n---- Account Details ----");
console.log("Name:", account.name);
console.log("Balance: ₹" + account.balance);