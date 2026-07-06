
let fruits = ["Apple", "Orange", "Banana"];
console.log("Original Array:", fruits);

// push() - adds an element to the end
fruits.push("Mango");
console.log("\nAfter push('Mango'):", fruits);

// pop() - removes the last element
fruits.pop();
console.log("After pop():", fruits);

// shift() - removes the first element
fruits.shift();
console.log("After shift():", fruits);

// unshift() - adds an element to the beginning
fruits.unshift("Grapes");
console.log("After unshift('Grapes'):", fruits);

// splice() - add/remove elements at a specific index
// Here: at index 1, remove 0 elements, insert "Pineapple"
fruits.splice(1, 0, "Pineapple");
console.log("After splice(1, 0, 'Pineapple'):", fruits);

// slice() - returns a shallow copy of a portion of the array (does not modify original)
let slicedFruits = fruits.slice(0, 2);
console.log("After slice(0, 2):", slicedFruits);
console.log("Original array remains unchanged:", fruits);