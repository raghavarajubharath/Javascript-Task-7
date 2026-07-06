
(function () {
  let employees = [
    { name: "Bharath", salary: 20000 },
    { name: "Raju", salary: 35000 },
    { name: "Vigneash", salary: 50000 },
    { name: "Rishika", salary: 70000 },
  ];

  // map() - Increase every salary by ₹5,000.
  let increasedSalaries = employees.map((emp) => {
    return { name: emp.name, salary: emp.salary + 5000 };
  });
  console.log("---- After map() - Salary + ₹5000 ----");
  console.log(increasedSalaries);

  // filter() - Salary greater than ₹30,000.
  let highEarners = employees.filter((emp) => emp.salary > 30000);
  console.log("\n---- After filter() - Salary > ₹30,000 ----");
  console.log(highEarners);

  // find() - Find salary ₹50,000.
  let foundEmployee = employees.find((emp) => emp.salary === 50000);
  console.log("\n---- After find() - Salary === ₹50,000 ----");
  console.log(foundEmployee);

  // reduce() - Calculate total salary.
  let totalSalary = employees.reduce((total, emp) => total + emp.salary, 0);
  console.log("\n---- After reduce() - Total Salary ----");
  console.log("Total Salary:", totalSalary);

  // some() - Check whether any employee earns more than ₹60,000.
  let anyAboveSixty = employees.some((emp) => emp.salary > 60000);
  console.log("\n---- After some() - Any Salary > ₹60,000? ----");
  console.log(anyAboveSixty);

  // every() - Check whether every employee earns more than ₹15,000.
  let allAboveFifteen = employees.every((emp) => emp.salary > 15000);
  console.log("\n---- After every() - All Salaries > ₹15,000? ----");
  console.log(allAboveFifteen);

})();