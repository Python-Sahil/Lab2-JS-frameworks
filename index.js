// index.js
// Entry point for Lab Assignment 2
// Authors:Sahil Rai, Dhiraj DC and Aditya Khatri

import {
  greetStudent,
  convertKmToMiles,
  calculateFactorial,
  createPassword,
} from "./utils.js";

// Call functions
greetStudent("Sahil", "Rai", "JavaScript Frameworks");
greetStudent("Aditya", "Khatri", "JavaScript Frameworks");
greetStudent("Dhiraj", "DC", "JavaScript Frameworks");

console.log(`10 km is equal to ${convertKmToMiles(10)} miles`);

console.log(`Factorial of 5 is: ${calculateFactorial(5)}`);

console.log(`Generated strong password: ${createPassword(12)}`);
