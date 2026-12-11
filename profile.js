// profile.js - my profile card: stores facts in variables and prints them with template literals
const firstName = "Etiko";
const city = "Kutaisi";
const favoriteLanguage = "JavaScript";
let age = 21;
let sessionsDone = 1;
let isStudent = true;

// later in the code: one more session completed, so a let variable changes
sessionsDone = sessionsDone + 1;

console.log("=== Profile Card ===");
console.log(`Hi, I am ${firstName}.`);
console.log(`I am ${age} years old and I live in ${city}.`);
console.log(`I am learning ${favoriteLanguage}.`);
console.log(`Sessions completed: ${sessionsDone}`);
console.log(`Is student: ${isStudent}`);

console.log("=== Types ===");
console.log(`firstName: ${typeof firstName}`);
console.log(`age: ${typeof age}`);
console.log(`isStudent: ${typeof isStudent}`);