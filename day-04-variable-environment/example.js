// Day 4: Variable environment and how functions work
// Run with: node example.js
// To Run on Browser attach these file with <script src="./example.js"></script> in your index.html file


var x = 1; // the "global" x, stored in the Global EC's variable environment

// ─────────────────────────────────────────────
// 1. The example from my notes: three separate x variables
// ─────────────────────────────────────────────
a();
b();
console.log(x); // 1  (the global x was never touched)

function a() {
  var x = 10; // local x: stored in a()'s own variable environment
  console.log(x); // 10
}

function b() {
  var x = 100; // another local x: stored in b()'s own variable environment
  console.log(x); // 100
}

// Output: 10, 100, 1
//
//   Call stack         Memory (variable environment of each EC)
//   ┌────────┐         Global EC : x: 1,  a: {...},  b: {...}
//   │  a()   │  ───►   a() EC    : x: 10
//   ├────────┤         b() EC    : x: 100   (created later, after a() was popped)
//   │ Global │
//   └────────┘         three separate memories, three separate x variables

// ─────────────────────────────────────────────
// 2. Changing a local x never changes the global x
// ─────────────────────────────────────────────
function changeLocal() {
  var x = 50;
  x = x + 1;
  console.log(x); // 51
}
changeLocal();
console.log(x); // 1

// ─────────────────────────────────────────────
// 3. No local variable found? JS searches outwards (the scope chain)
// ─────────────────────────────────────────────
function c() {
  console.log(x); // no local x here, so JS finds the outer x
}
c(); // 1

// ─────────────────────────────────────────────
// 4. Local variables are gone once the function returns
// ─────────────────────────────────────────────
function square(num) {
  var ans = num * num; // local variable, lives only while square() runs
  return ans;
}
console.log(square(3)); // 9
try {
  console.log(ans); // square()'s context was popped, so ans is gone
} catch (err) {
  console.log(err.name + ": " + err.message); // ReferenceError: ans is not defined
}

// ─────────────────────────────────────────────
// 5. Good to know (extra): assigning WITHOUT declaring a local reaches the outer variable
// ─────────────────────────────────────────────
function changeOuter() {
  x = 99; // no 'var x' in this function, so the scope chain finds the global x
}
changeOuter();
console.log(x); // 99
