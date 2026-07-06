
let atmBalance = 50000;
let running = true;

while (running) {
  let choice = prompt(
    "ATM Menu\n1. Balance\n2. Deposit\n3. Withdraw\n4. Exit\nEnter your choice:"
  );
  choice = Number(choice);

  switch (choice) {
    case 1:
      console.log("Current Balance: ₹" + atmBalance);
      alert("Current Balance: ₹" + atmBalance);
      break;

    case 2: {
      let depositAmount = Number(prompt("Enter amount to deposit:"));
      if (depositAmount > 0) {
        atmBalance += depositAmount;
        console.log("Deposited ₹" + depositAmount + ". New Balance: ₹" + atmBalance);
        alert("Deposited ₹" + depositAmount + ". New Balance: ₹" + atmBalance);
      } else {
        alert("Invalid deposit amount.");
      }
      break;
    }

    case 3: {
      let withdrawAmount = Number(prompt("Enter amount to withdraw:"));
      if (withdrawAmount > 0 && withdrawAmount <= atmBalance) {
        atmBalance -= withdrawAmount;
        console.log("Withdrew ₹" + withdrawAmount + ". New Balance: ₹" + atmBalance);
        alert("Withdrew ₹" + withdrawAmount + ". New Balance: ₹" + atmBalance);
      } else {
        alert("Invalid withdrawal amount or insufficient balance.");
      }
      break;
    }

    case 4:
      console.log("Thank you for using the ATM. Goodbye!");
      alert("Thank you for using the ATM. Goodbye!");
      running = false;
      break;

    default:
      alert("Invalid choice. Please select 1-4.");
  }
}