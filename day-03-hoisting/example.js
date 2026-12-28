// Day 3: Hoisting
// Run with: node example.js
//// To Run on Browser attach these file with <script src="./example.js"></script> in your index.html file

// Every example sits inside its own function so the declarations don't clash.
// (Each function call gets its own execution context and its own memory.)

function show(label, fn) {
  console.log("\n--- " + label + " ---");
  fn();
}

function report(err) {
  console.log(err.name + ": " + err.message);
}

// ─────────────────────────────────────────────
// 1. Hoisting with functions: four examples from my notes
// ─────────────────────────────────────────────

show("Example 1: a function and a var", function () {
  getName();      // Janki      (the whole function was stored during memory creation)
  console.log(x); // undefined  (var is a placeholder until the line 'var x = 7' runs)
  var x = 7;
  function getName() {
    console.log("Janki");
  }
});

show("Example 2: x is never declared", function () {
  getName(); // Janki
  try {
    console.log(x); // no memory was allocated for x
  } catch (err) {
    report(err); // ReferenceError: x is not defined
  }
  function getName() {
    console.log("Janki");
  }
});

show("Example 3: logging the function itself", function () {
  getName();            // Janki
  console.log(getName); // the whole function (Node prints [Function: getName])
  var x = 7;
  function getName() {
    console.log("Janki");
  }
  console.log(getName); // the same function again
});

show("Example 4: an arrow function stored in a var", function () {
  try {
    getName(); // getName exists, but its value is undefined, so this is undefined()
  } catch (err) {
    report(err); // TypeError: getName is not a function
  }
  console.log(getName); // undefined
  var getName = () => {
    console.log("Janki");
  };
  getName(); // Janki  (works now that the line has run)
});

// ─────────────────────────────────────────────
// 2. undefined vs not defined
// ─────────────────────────────────────────────

show("undefined vs not defined", function () {
  var declared; // declared, but never assigned
  console.log(declared); // undefined  (memory exists, and undefined is the placeholder)
  try {
    console.log(neverDeclared); // memory was never allocated
  } catch (err) {
    report(err); // ReferenceError: neverDeclared is not defined
  }
});

// ─────────────────────────────────────────────
// 3. let and const: hoisted, but kept in the Temporal Dead Zone
// ─────────────────────────────────────────────

show("let in the TDZ vs var", function () {
  try {
    console.log(a);
  } catch (err) {
    report(err); // ReferenceError: Cannot access 'a' before initialization
  }
  let a = 10;

  console.log(b); // undefined
  var b = 10;
});

show("const in the TDZ", function () {
  try {
    console.log(PI);
  } catch (err) {
    report(err); // ReferenceError: Cannot access 'PI' before initialization
  }
  const PI = 3.14;
  console.log(PI); // 3.14
});

// ─────────────────────────────────────────────
// 4. TDZ is about time, not position in the file
// ─────────────────────────────────────────────

show("TDZ is about time, not position", function () {
  const showValue = () => console.log(value); // written ABOVE the let
  try {
    showValue(); // called too early: value is still in the TDZ
  } catch (err) {
    report(err); // ReferenceError: Cannot access 'value' before initialization
  }
  let value = 5;
  showValue(); // 5  (called after initialisation, so it works)
});
