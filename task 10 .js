
let token = Number(prompt("Enter Token Number:\n1 - Doctor A\n2 - Doctor B\n3 - Doctor C"));

switch (token) {
  case 1:
    console.log("Your appointment is with Doctor A.");
    alert("Your appointment is with Doctor A.");
    break;
  case 2:
    console.log("Your appointment is with Doctor B.");
    alert("Your appointment is with Doctor B.");
    break;
  case 3:
    console.log("Your appointment is with Doctor C.");
    alert("Your appointment is with Doctor C.");
    break;
  default:
    console.log("Invalid Token Number.");
    alert("Invalid Token Number.");
}