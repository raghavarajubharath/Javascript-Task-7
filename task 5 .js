
let correctUsername = "admin";
let correctPassword = "1234";

let enteredUsername = prompt("Enter Username:");
let enteredPassword = prompt("Enter Password:");

if (enteredUsername === correctUsername && enteredPassword === correctPassword) {
  console.log("Welcome, " + enteredUsername + "!");
  alert("Welcome, " + enteredUsername + "!");
} else {
  console.log("Invalid Username or Password");
  alert("Invalid Username or Password");
}