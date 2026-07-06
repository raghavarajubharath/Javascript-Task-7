
function checkSignal(signal) {
  switch (signal) {
    case "Red":
      console.log("Stop");
      break;
    case "Yellow":
      console.log("Ready");
      break;
    case "Green":
      console.log("Go");
      break;
    default:
      console.log("Invalid Signal");
  }
}

// Test cases
checkSignal("Red");    // Stop
checkSignal("Yellow"); // Ready
checkSignal("Green");  // Go

// You can also try with prompt() in the browser:
// let signal = prompt("Enter signal color (Red/Yellow/Green):");
// checkSignal(signal);