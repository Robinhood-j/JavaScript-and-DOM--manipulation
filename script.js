// ===== Part 1: Variables, Conditionals, and User Input =====

// Example variables
let userName = "Alice";
let userAge = 20;

// Conditional logic
if (userAge >= 18) {
  console.log(userName + " is an adult.");
} else {
  console.log(userName + " is a minor.");
}

// ===== Part 2: Functions =====

// Function 1: Calculate total price with tax
function calculateTotal(price, taxRate) {
  return price + (price * taxRate);
}

// Function 2: Format a greeting message
function greetUser(name) {
  return `Hello, ${name}! Welcome to JavaScript fundamentals.`;
}

// Display greeting in console
console.log(greetUser(userName));

// ===== Part 3: Loops =====

// Loop 1: Countdown
for (let i = 5; i >= 1; i--) {
  console.log("Countdown:", i);
}

// Loop 2: Loop through an array
let fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.forEach((fruit, index) => {
  console.log(`Fruit ${index + 1}: ${fruit}`);
});

// ===== Part 4: DOM Manipulation =====

// 1. Change text when button is clicked
document.getElementById("changeTextBtn").addEventListener("click", () => {
  document.getElementById("intro-text").textContent =
    "JavaScript can dynamically change this text!";
});

// 2. Toggle box visibility
document.getElementById("toggleBoxBtn").addEventListener("click", () => {
  document.getElementById("colorBox").classList.toggle("hidden");
});

// 3. Dynamically create a new element
let outputDiv = document.getElementById("output");
let newMessage = document.createElement("p");
newMessage.textContent = "This paragraph was created with JavaScript!";
outputDiv.appendChild(newMessage);
