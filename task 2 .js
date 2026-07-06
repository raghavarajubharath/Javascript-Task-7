
let employees = [
  { name: "Bharath", salary: 30000 },
  { name: "Raju", salary: 45000 },
  { name: "Vigneash", salary: 60000 },
  { name: "Rishika", salary: 38000 },
];

// 1. Find highest salary.
let highestSalary = employees[0].salary;
for (let emp of employees) {
  if (emp.salary > highestSalary) {
    highestSalary = emp.salary;
  }
}
console.log("Highest Salary:", highestSalary);

// 2. Find lowest salary.
let lowestSalary = employees[0].salary;
for (let emp of employees) {
  if (emp.salary < lowestSalary) {
    lowestSalary = emp.salary;
  }
}
console.log("Lowest Salary:", lowestSalary);

// 3. Add ₹5000 bonus.
for (let emp of employees) {
  emp.salary = emp.salary + 5000;
}
console.log("\n---- After Adding ₹5000 Bonus ----");
console.log(employees);

// 4. Print total salary.
let totalSalary = 0;
for (let emp of employees) {
  totalSalary += emp.salary;
}
console.log("\nTotal Salary (after bonus):", totalSalary);

// 5. Print employees earning above ₹40,000.
console.log("\n---- Employees Earning Above ₹40,000 ----");
for (let emp of employees) {
  if (emp.salary > 40000) {
    console.log(`${emp.name} - ₹${emp.salary}`);
  }
}