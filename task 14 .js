
let secondsElapsed = 0;

function showTime() {
  let now = new Date();
  let hours = String(now.getHours()).padStart(2, "0");
  let minutes = String(now.getMinutes()).padStart(2, "0");
  let seconds = String(now.getSeconds()).padStart(2, "0");
  console.log(`Current Time: ${hours}:${minutes}:${seconds}`);
}

// Show time immediately, then every second.
showTime();

let clockInterval = setInterval(() => {
  showTime();
  secondsElapsed++;

  // Stop after 10 seconds.
  if (secondsElapsed >= 10) {
    clearInterval(clockInterval);
    console.log("Clock stopped after 10 seconds.");
  }
}, 1000);