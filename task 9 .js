
let age = Number(prompt("Enter your age:"));

if (age >= 18) {
  let wantsToBook = confirm("You are eligible! Do you want to book the movie ticket?");
  if (wantsToBook) {
    console.log("Movie ticket booked successfully!");
    alert("Movie ticket booked successfully!");
  } else {
    console.log("Booking cancelled by user.");
    alert("Booking cancelled.");
  }
} else {
  console.log("Not Allowed: You must be 18 or older to book this movie.");
  alert("Not Allowed: You must be 18 or older to book this movie.");
}