
let students = [
  { name: "Bharath", id: 101, mark: 85 },
  { name: "Raju", id: 102, mark: 45 },
  { name: "Vigneash", id: 103, mark: 25 },
  { name: "Rishika", id: 104, mark: 70 },
];

// 1. Print all students.
console.log("---- All Students ----");
for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}

// 2. Print only student names.
console.log("\n---- Student Names ----");
for (let student of students) {
  console.log(student.name);
}

// 3. Find student ID 102.
console.log("\n---- Find Student ID 102 ----");
let foundStudent = null;
for (let student of students) {
  if (student.id === 102) {
    foundStudent = student;
    break;
  }
}
if (foundStudent) {
  console.log("Found:", foundStudent);
} else {
  console.log("Student with ID 102 not found.");
}

// 4. Print students who passed (mark >= 35).
console.log("\n---- Passed Students (mark >= 35) ----");
for (let student of students) {
  if (student.mark >= 35) {
    console.log(`${student.name} (Mark: ${student.mark}) - PASSED`);
  }
}

// 5. Count total students.
console.log("\n---- Total Students ----");
console.log("Total Students:", students.length);