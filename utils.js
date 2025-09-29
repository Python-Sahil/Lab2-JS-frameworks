// utils.js
// Utility functions for Lab Assignment 2
// Authors:Sahil Rai, Dhiraj DC and Aditya Khatri

// Function 1: Greeting
export function greetStudent(firstName, lastName, course) {
  console.log(`Welcome ${firstName} ${lastName} to the ${course} course!`);
}

// Function 2: Conversion (km → miles)
export function convertKmToMiles(km) {
  return (km * 0.621371).toFixed(2);
}

// Function 3: Math function (factorial)
export function calculateFactorial(n) {
  if (n < 0) return "Factorial not defined for negative numbers.";
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Function 4: Advanced (password generator)
export function createPassword(length = 10) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}
