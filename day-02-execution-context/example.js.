// Day 2: Execution Context
// Run with: node example.js OR 
// To Run on Browser attach these file with <script src="./examole.js"></script> in your index.html file

// ─────────────────────────────────────────────
// 1. The worked example from my notes
// ─────────────────────────────────────────────
// Memory creation (GEC):  n: undefined, square: {fn}, square2: undefined, square4: undefined
var n = 2;

function square(num) {
  // A new Function Execution Context is created for every call:
  //   creation  -> num: undefined, ans: undefined
  //   execution -> num = 2, ans = 4, return 4
  var ans = num * num;
  return ans;
}

var square2 = square(n); // FEC for square(2) pushed on the call stack, then popped
var square4 = square(4); // another new FEC for square(4)

console.log("square2 =", square2); // 4
console.log("square4 =", square4); // 16

// ─────────────────────────────────────────────
// 2. Hoisting = the memory creation phase
// ─────────────────────────────────────────────

// var -> undefined during memory creation
console.log(a); // undefined
var a = 10;
console.log(a); // 10

// function declaration -> stored in full
greet(); // Hello Janki
function greet() {
  console.log("Hello Janki");
}

// let / const -> Temporal Dead Zone
try {
  console.log(b);
} catch (err) {
  console.log(err.name + ": " + err.message); // ReferenceError
}
let b = 10;
console.log(b); // 10

// ─────────────────────────────────────────────
// 3. Watching the call stack
// ─────────────────────────────────────────────
function third() {
  console.log("third() is on top of the stack");
  // The stack trace shows the stack, most recent call first
  console.log(new Error().stack.split("\n").slice(1, 4).join("\n"));
}
function second() {
  third();
}
function first() {
  second();
}
first();
