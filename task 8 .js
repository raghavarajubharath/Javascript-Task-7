
let score = [10, 25, 40, 60, 80, 100];

// 1. Highest score
let highestScore = score[0];
for (let s of score) {
  if (s > highestScore) {
    highestScore = s;
  }
}
console.log("Highest Score:", highestScore);

// 2. Lowest score
let lowestScore = score[0];
for (let s of score) {
  if (s < lowestScore) {
    lowestScore = s;
  }
}
console.log("Lowest Score:", lowestScore);

// 3. Total score
let totalScore = 0;
for (let s of score) {
  totalScore += s;
}
console.log("Total Score:", totalScore);

// 4. Average score
let averageScore = totalScore / score.length;
console.log("Average Score:", averageScore);