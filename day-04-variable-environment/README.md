# Day 4: Variable Environment and How Functions Work

> Day 2 said every execution context has a **memory component**. Today We look closely at that memory, and at why **every function call gets its own**.

## 📌 What I'm covering
1. What is the variable environment?
2. Local variables, global variables and shadowing
3. Worked example: three separate `x` variables
4. How functions work in JS
5. Step by step with the call stack

---

## 1. What is the variable environment?

> **Variable environment:** the **memory part** of an execution context where **variables and functions are stored.**

It's the memory component from Day 2, the one that holds the key : value pairs.

```
┌───────────────────────────┬───────────────────────┐
│ Memory Component          │ Code Component        │
│ (Variable Environment)    │ (Thread of Execution) │
│ key : value pairs         │ code runs line by line│
└───────────────────────────┴───────────────────────┘
```

---

## 2. Local variables, global variables and shadowing

| Term | Meaning |
|---|---|
| **Local variable** | Declared **inside a function**. It exists **only while that function's EC exists**. |
| **Global variable** | Declared **outside any function**, in the Global EC. |
| **Shadowing** | A local variable with the **same name as an outer one**, which **hides** the outer one inside that function. |

*(Shadowing gets its own day later, together with block scope.)*

---

## 3. Worked example: three separate `x` variables

```js
var x = 1;
a();
b();
console.log(x);

function a() {
  var x = 10;
  console.log(x);
}

function b() {
  var x = 100;
  console.log(x);
}
```

**Output:** `10`, `100`, `1`

**Why?** Let's see the diagram:

```
 Call stack         Memory (variable environment of each EC)
┌────────┐          ┌─ Global EC ─────────────────┐
│  a()   │  ──────► │ x: 1    a: {...}   b: {...} │
├────────┤          └─────────────────────────────┘
│ Global │          ┌─ a() EC ─┐   ┌─ b() EC ──┐
└────────┘          │ x: 10    │   │ x: 100    │
                    └──────────┘   └───────────┘
        three separate memories, three separate x variables
```

### Notes
- Every function call → **new EC** → its **own variable environment**
- Same variable name in different functions = **separate variables**
- Local variables live **only while the function runs**
- Global `x` and local `x` are **different memory locations**
- Changing a local `x` **never changes** the global `x`
- If no local variable is found inside the function, JS **searches outwards** (it follows the **scope chain**)

---

## 4. How do functions work in JS?

Every time a function is called, JS creates a **new execution context** for it, and each context has **its own memory, so its own variable environment**.

So if two functions both declare `var x`, those are **two separate variables**, and neither affects the **global** `var x`.

When the function finishes, its context is **popped off the call stack** and its **local variables are gone (deleted)**.

If a variable isn't found locally, JavaScript **looks outwards through the scope chain**.

---

## 5. Step by step with the call stack

Using the example above:

| Step | What happens | Call stack |
|---|---|---|
| 1 | **Global EC** is created. Memory creation: `x: undefined`, `a: {fn}`, `b: {fn}` | `Global` |
| 2 | Code execution: `x = 1` | `Global` |
| 3 | `a()` is called → **new EC**. Creation: `x: undefined`. Execution: `x = 10`, logs `10` | `a()` / `Global` |
| 4 | `a()` finishes → its EC is **popped**, its local `x` is **deleted** | `Global` |
| 5 | `b()` is called → **new EC**. `x: 100`, logs `100` | `b()` / `Global` |
| 6 | `b()` finishes → popped, local `x` deleted | `Global` |
| 7 | `console.log(x)` runs in the Global EC → logs **`1`** | `Global` |
| 8 | All code has run → **Global EC is popped**, stack is empty | *(empty)* |

---
 
## 6. The shortest program in JS
 
> The **shortest JS program is an empty file.**
 
Even an empty file isn't really empty. The JS engine still:
- creates the **Global Execution Context**
- creates the **global object**, `window` (in the browser)
- creates **`this`**, and at the global level `this` points to `window`
 
```
┌─ Global Execution Context ──────────────┐
│  Global object : window                 │
│  this          : window                 │
└─────────────────────────────────────────┘
        (all of this exists in an empty file)
```
 
### `window`, the global object
- In the browser, the global object is called **`window`**.
- It comes with **lots of built-in functions and variables** (`alert`, `setTimeout`, `document`, ...), created by the engine **before any code runs**.
- At the **global level**, **`this === window`** is `true`.
 
### Global variables and `window`
 
```js
var x = 10;
 
console.log(x);        // 10
console.log(window.x); // 10
console.log(this.x);   // 10
```
 
All three print `10`, because a global `var` gets **attached to `window`**.
Calling `x`, `window.x` and `this.x` at the global level all reach the **same variable**.
 
### Where `var` and `let` / `const` are stored
 
```js
var a = 1;
let b = 2;
 
console.log(window.a); // 1
console.log(window.b); // undefined
```
 
```
 Global memory                       Script scope (separate)
┌──────────────────────┐            ┌──────────────────────┐
│ window                │           │ b : 2                │
│   a : 1   ◄── var     │           │   ◄── let / const    │
└──────────────────────┘            └──────────────────────┘
```
 
- **`var`** goes on the global object, so `window.a` works.
- **`let` / `const`** live in a **separate "Script" scope**, **not** on `window`.
 
### 💡 Good to know (extra, not from my notes)
This is the **browser** behaviour. In **Node.js** there is no `window`: the global object is `globalThis`, top-level `this` is `module.exports` (an empty object), and a top-level `var` stays **local to the file**. So run `global-object.html` in a browser, not with `node`.
 
---

## ⚡ Quick revision

1. **Variable environment** = the memory part of an execution context.
2. **Every function call** → new EC → its **own** variable environment.
3. Same name in different functions = **separate variables**, separate memory.
4. Local variables **die** when the function returns (EC popped).
5. Changing a local `x` never changes the global `x`.
6. Not found locally → JS searches **outwards**: the **scope chain**.
7. **Shortest program = empty file**, still gets a Global EC, `window` and `this`.
8. Global level: **`this === window`**.
9. Global `var` → on **`window`**. Global `let` / `const` → **not** on `window` (Script scope).

## 💻 Code
Run it with `node example.js`. See [example.js](./example.js).

## ✅ What I learned
- **Every function call** → new EC → its **own** variable environment and that's how Changing a local `x` never changes the global `x`.

## ➡️ Next
**Day 5: The global object (`window`, `this`) and `var` vs `let` vs `const`**
