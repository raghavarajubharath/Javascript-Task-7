
let company = " Stackly IT ";

// 1. Convert to uppercase.
console.log("Uppercase:", company.toUpperCase());

// 2. Convert to lowercase.
console.log("Lowercase:", company.toLowerCase());

// 3. Remove spaces (trim removes only leading/trailing spaces).
console.log("Trimmed:", `"${company.trim()}"`);

// 4. Replace "IT" with "Software".
console.log("Replaced:", company.replace("IT", "Software"));

// 5. Check whether "Stackly" exists.
console.log("Contains 'Stackly'?:", company.includes("Stackly"));

// 6. Split using space.
console.log("Split by space:", company.trim().split(" "));