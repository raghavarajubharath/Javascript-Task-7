
(function () {

  let employees = [
    { id: 1, name: "Bharath", salary: 30000 },
    { id: 2, name: "Raju", salary: 45000 },
    { id: 3, name: "Vigneash", salary: 60000 },
    { id: 4, name: "Rishika", salary: 25000 },
  ];

  // ---------- Function Definitions ----------

  // 1. View Employees
  function viewEmployees() {
    console.log("\n---- All Employees ----");
    employees.forEach((emp) => {
      console.log(`ID: ${emp.id} | Name: ${emp.name} | Salary: ₹${emp.salary}`);
    });
  }

  // 2. Search Employee by ID
  function searchEmployeeById(id) {
    let employee = employees.find((emp) => emp.id === id);
    console.log("\n---- Search Result ----");
    if (employee) {
      console.log(`Found: ${employee.name} - ₹${employee.salary}`);
    } else {
      console.log("Employee not found.");
    }
    return employee;
  }

  // 3. Add Bonus (uses a callback function to apply the bonus logic)
  function addBonus(bonusAmount, callback) {
    employees = employees.map((emp) => {
      return { ...emp, salary: emp.salary + bonusAmount };
    });
    console.log(`\nBonus of ₹${bonusAmount} added to all employees.`);
    if (typeof callback === "function") {
      callback();
    }
  }

  // 4. Find Highest Salary
  function findHighestSalary() {
    let highest = employees.reduce((max, emp) =>
      emp.salary > max.salary ? emp : max
    );
    console.log(`\nHighest Salary: ${highest.name} - ₹${highest.salary}`);
    return highest;
  }

  // 5. Find Lowest Salary
  function findLowestSalary() {
    let lowest = employees.reduce((min, emp) =>
      emp.salary < min.salary ? emp : min
    );
    console.log(`\nLowest Salary: ${lowest.name} - ₹${lowest.salary}`);
    return lowest;
  }

  // 6. Calculate Total Salary
  function calculateTotalSalary() {
    let total = employees.reduce((sum, emp) => sum + emp.salary, 0);
    console.log(`\nTotal Salary (all employees): ₹${total}`);
    return total;
  }

  // 7. Filter Salary Above ₹40,000
  function filterAboveForty() {
    let filtered = employees.filter((emp) => emp.salary > 40000);
    console.log("\n---- Employees Earning Above ₹40,000 ----");
    filtered.forEach((emp) => console.log(`${emp.name} - ₹${emp.salary}`));
    return filtered;
  }

  // 8. Print Employee Report (uses template literals)
  function printEmployeeReport() {
    console.log("\n========== EMPLOYEE REPORT ==========");
    employees.forEach((emp) => {
      console.log(`
  Employee ID   : ${emp.id}
  Name          : ${emp.name}
  Salary        : ₹${emp.salary}
  --------------------------------------`);
    });
    console.log(`Total Employees: ${employees.length}`);
    console.log(`Total Payroll  : ₹${calculateTotalSalaryQuiet()}`);
    console.log("======================================");
  }

  // helper used internally to avoid duplicate console logs
  function calculateTotalSalaryQuiet() {
    return employees.reduce((sum, emp) => sum + emp.salary, 0);
  }

  // 9. Display Current Date & Time
  function displayCurrentDateTime() {
    let now = new Date();
    console.log(`\nCurrent Date & Time: ${now.toLocaleString()}`);
  }

  // 10. Fetch Employee Data from an API (Promise-based)
  function fetchEmployeeDataFromAPI() {
    console.log("\nFetching employee data from API...");
    fetch("https://fakestoreapi.com/users")
      .then((response) => response.json())
      .then((data) => {
        console.log("---- API Employee Data (sample) ----");
        data.slice(0, 5).forEach((user) => {
          console.log(`${user.name.firstname} ${user.name.lastname} - ${user.email}`);
        });
      })
      .catch((error) => {
        console.error("Error fetching employee data:", error);
      });
  }

  // ---------- Main Menu (uses switch + prompt) ----------
  function runPayrollSystem() {
    let exit = false;

    while (!exit) {
      let choice = prompt(`Employee Payroll System
  1. View Employees
  2. Search Employee by ID
  3. Add Bonus
  4. Find Highest Salary
  5. Find Lowest Salary
  6. Calculate Total Salary
  7. Filter Salary Above ₹40,000
  8. Print Employee Report
  9. Display Current Date & Time
  10. Fetch Employee Data from an API
  11. Exit
  Enter your choice:`);

      choice = Number(choice);

      switch (choice) {
        case 1:
          viewEmployees();
          break;

        case 2: {
          let id = Number(prompt("Enter Employee ID:"));
          searchEmployeeById(id);
          break;
        }

        case 3: {
          let bonus = Number(prompt("Enter bonus amount to add for all employees:"));
          addBonus(bonus, () => {
            console.log("Bonus application complete. Here are updated records:");
            viewEmployees();
          });
          break;
        }

        case 4:
          findHighestSalary();
          break;

        case 5:
          findLowestSalary();
          break;

        case 6:
          calculateTotalSalary();
          break;

        case 7:
          filterAboveForty();
          break;

        case 8:
          printEmployeeReport();
          break;

        case 9:
          displayCurrentDateTime();
          break;

        case 10:
          fetchEmployeeDataFromAPI();
          break;

        case 11:
          console.log("\nExiting Employee Payroll System. Goodbye!");
          alert("Exiting Employee Payroll System. Goodbye!");
          exit = true;
          break;

        default:
          alert("Invalid choice. Please select a number between 1 and 11.");
      }
    }
  }

  // Start the system
  runPayrollSystem();

})();