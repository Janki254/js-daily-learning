# Day 2: Execution Context in JavaScript
>**"Everything in JavaScript happens inside an Execution Context."**

## 📌 What I'm covering
1. What is an Execution Context?
2. Global Execution Context (GEC)
3. Function Execution Context (FEC)
4. Memory creation phase
5. Code execution phase
6. Call stack
7. How hoisting and the Temporal Dead Zone come out of all this

---
 
## 1. What is an Execution Context?
 
An **Execution Context (EC)** is the environment where JavaScript code is evaluated and executed. Whenever JavaScript runs code, it needs an environment to keep track of:
 
- variables and their values
- function declarations
- the current scope and execution flow
- the value of `this`
 

Every execution context has two components:
 
```
┌───────────────────────────┬───────────────────────┐
│ Memory Component          │ Code Component        │
│ (Variable Environment)    │ (Thread of Execution) │
│ key : value pairs         │ code runs line by line│
│   a  : undefined → 10     │                       │
│   fn : { whole function } │                       │
└───────────────────────────┴───────────────────────┘
```
 
| Component | Also called | What it does |
|---|---|---|
| **Memory component** | Variable environment | Stores variables and functions as key : value pairs |
| **Code component** | Thread of execution | Runs the code one line at a time |
 
---
## 2. Types of Execution Context
 
| Type | Created when | Notes |
|---|---|---|
| **Global EC (GEC)** | The script starts executing | Created **only once**. Provides the global environment, creates the global object (`window` in browsers, `globalThis` in Node.js) and sets `this` to it |
| **Function EC (FEC)** | A function is called (invoked) | A **new one for every call** |
| **Eval EC** | `eval()` is called | Rarely used |
 
---
 
## 3. The two phases of every Execution Context
 
Whenever an EC is created, it goes through **two phases**:
 
| Phase | What happens |
|---|---|
| **1. Memory creation phase** | Prepares the environment: memory is allocated for variables and functions |
| **2. Code execution phase** | Executes the actual statements, line by line, and assigns values |
 
### What the memory creation phase does
 
| Declaration | Stored as |
|---|---|
| `var` variable | `undefined` |
| Function declaration | The **whole function** (function object with its code) |
| `let` / `const` | Created, but **uninitialised** until execution reaches the declaration (Temporal Dead Zone) |
 
--- 
## 4. Worked example: step by step
 
```js
var n = 2;
function square(num) {
  var ans = num * num;
  return ans;
}
var square2 = square(n);
var square4 = square(4);
```
 
### Step 1: Global EC, memory creation
```
n       : undefined
square  : { ...whole function code... }
square2 : undefined
square4 : undefined
```
 
### Step 2: Global EC, code execution
- `n = 2`
- `var square2 = square(n)` → a function is called, so a **new Function EC** is created.
 
### Step 3: Function EC for `square(n)`
| Phase | State |
|---|---|
| Creation | `num: undefined`, `ans: undefined` |
| Execution | `num = 2` → `ans = 4` → `return 4` |
 
`return` hands control back to the place where the function was invoked, so **`square2` becomes `4`**.
 
### Step 4: Clean-up
The whole EC for `square(n)` is **deleted** and control moves to the next line. The same thing happens for `square(4)`, which gives `square4 = 16`.
 
### Step 5: The end
After all the code has run, the Global EC is **popped** and the stack becomes **empty**.
 
> **So:** Memory creation = *prepares the environment*. Code execution = *executes the actual statements*.
 
---
 
## 5. The Call Stack
 
The **call stack** is a **LIFO (Last-In, First-Out)** data structure used by JavaScript. It holds the execution contexts and keeps track of the active one. **The GEC is always at the bottom.**
sing the example above:
 
```
  ①               ②               ③               ④               ⑤
┌───────────┐   ┌───────────┐   ┌───────────┐   ┌───────────┐   ┌───────────┐
│           │   │ square(n) │   │           │   │ square(4) │   │           │
├───────────┤   ├───────────┤   ├───────────┤   ├───────────┤   │  (empty)  │
│    GEC    │   │    GEC    │   │    GEC    │   │    GEC    │   │           │
└───────────┘   └───────────┘   └───────────┘   └───────────┘   └───────────┘
 program         call            square(n)       call            GEC popped,
 starts          square(n)       returns,        square(4)       stack is empty
                                 popped out
```
 
The call stack is also known as: **Execution Context Stack, Program Stack, Control Stack, Runtime Stack, or Machine Stack.**

---
 
## 6. How hoisting relates to the Execution Context
 
> **Hoisting is a result of the memory creation phase.**
> Hoisting does **not** move code upwards. The memory creation phase simply registers declarations **before** execution begins.
 
### ① `var`
```js
console.log(a); // undefined
var a = 10;
console.log(a); // 10
```
**Why?**
- *During memory creation:* `a → undefined`
- *During execution:* `console.log(a)` prints `undefined` → `a = 10`, so `a` becomes `10` → `console.log(a)` prints `10`
 
### ② Function declaration
```js
greet(); // Hello Janki
 
function greet() {
  console.log("Hello Janki");
}
```
**Why?** During memory creation, the function declaration is initialised with the **whole function object (code)**, so it can be called **before** its declaration appears.
 
### ③ `let` and `const`
```js
console.log(a); // ReferenceError
let a = 10;
```
**Why?**
- Unlike `var`, `let` and `const` are **not** initialised with `undefined`.
- They are created in the environment but stay **uninitialised until execution reaches their declaration**.
- This period of time is called the **Temporal Dead Zone (TDZ)**.
 
> **📝 Note:** Hoisting is JavaScript's behaviour of processing declarations before executing statements in their scope.
> - `var` is initialised with `undefined`
> - `let` and `const` stay uninitialised until their declaration is evaluated
> - Function declarations are fully initialised and can be invoked before their position in the code
 
---

## 💻 Code
Run it with `node example.js`. See [example.js](./example.js).
 
## ✅ What I learned
- **Question:** How is my code actually executed? Or: *what happens when my JS code runs?*
