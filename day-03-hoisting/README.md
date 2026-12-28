# Day 3: Hoisting

> Day 2 explained the **memory creation phase**. Today is the biggest thing that phase explains: **hoisting**.

## 📌 What I'm covering
1. What hoisting really is
2. Hoisting with functions: four examples
3. `undefined` vs *not defined*
4. `let` and `const`: hoisted, but in the Temporal Dead Zone
5. The Temporal Dead Zone: about time, not position
6. The errors hoisting causes

---

## 1. What hoisting really is

> **Hoisting does not move code upwards.**
> JS doesn't *physically* move declarations to the top of the code. The memory creation phase simply **registers declarations before execution begins**: memory is allocated for them before execution starts.

**Hoisting is a result of the memory creation phase.**

| Declaration | What the memory creation phase stores |
|---|---|
| `var` variable | `undefined` |
| Function declaration | The **whole function** (function object with its code) |
| `let` / `const` | Created, but **uninitialised** (Temporal Dead Zone) |

> **📝 Note: Hoisting is JS's behaviour of processing declarations before executing statements in their scope.**
> - Variables declared with `var` are initialised with `undefined`
> - `let` and `const` remain uninitialised until their declaration is evaluated
> - Function declarations are initialised and can be invoked before their position in the code

---

## 2. Hoisting with functions: four examples

### Example 1: a function and a `var`
```js
getName();
console.log(x);
var x = 7;
function getName() {
  console.log("Janki");
}
```
**Output:** `Janki`, then `undefined`

- `getName` is stored **in full** during memory creation, so it can be called early.
- `x` exists as `undefined` until the line `var x = 7` runs.

### Example 2: `x` is never declared
```js
getName();
console.log(x);
function getName() {
  console.log("Janki");
}
```
**Output:** `Janki`, then **`ReferenceError: x is not defined`**

We never allocated memory for `x`, so JS cannot resolve the identifier.

### Example 3: logging the function itself
```js
getName();
console.log(getName);
var x = 7;
function getName() {
  console.log("Janki");
}
console.log(getName);
```
**Output:** `Janki`, then the whole function, then the whole function again.

(In the browser console you see the function's source, `ƒ getName() {...}`. In Node it prints `[Function: getName]`.)

### Example 4: an arrow function stored in a `var`
```js
getName();
console.log(getName);
var getName = () => {
  console.log("Janki");
};
```
**Output:** **`TypeError: getName is not a function`**

- Because it is a **`var` variable**, `getName` is initialised with `undefined` in the memory creation phase.
- Calling `getName()` is really calling `undefined()`, which is a `TypeError`.
- The error stops the program on line 1, so `console.log(getName)` never runs. (If it did, it would print `undefined`.)

| Written as | Memory creation stores | Callable before its line? |
|---|---|---|
| `function getName() {}` | the whole function | ✅ Yes |
| `var getName = () => {}` | `undefined` | ❌ No, `TypeError` |

---

## 3. `undefined` vs *not defined*

| | Meaning | Example result |
|---|---|---|
| **`undefined`** | A **primitive value** in JavaScript. The variable **has been declared** but not assigned a value. | `var x; console.log(x)` → `undefined` |
| **not defined** | The variable has **not been declared** in an accessible scope. That's why it throws a `ReferenceError`. | `console.log(y)` → `ReferenceError: y is not defined` |

> **`undefined` is a placeholder in memory.** Memory is allocated, but the current value is `undefined`.
> **`undefined` ≠ not defined.**

---

## 4. `let` and `const`: hoisted, but in the Temporal Dead Zone

**Are `let` and `const` hoisted?** Yes, they are hoisted, but kept **uninitialised**.
`var` is hoisted as `undefined`, while `let` and `const` are hoisted into the **Temporal Dead Zone**.

```js
console.log(a); // ReferenceError: Cannot access 'a' before initialization
let a = 10;

console.log(b); // undefined
var b = 10;
```

**Why?** Unlike `var`, `let` and `const` are **not** initialised with `undefined`. They are created in the environment but **remain uninitialised until execution reaches their declaration**. This period of time is called the **Temporal Dead Zone (TDZ)**.

### Memory during the creation phase

```
┌─ Global ──────────────┐
│ b : undefined  (var)  │
└───────────────────────┘
┌─ Script ─────────────────────────────────────┐
│ a : <uninitialized>  ← TDZ  (let / const)    │
└──────────────────────────────────────────────┘
```

`var` goes into the **global object**. `let` and `const` go into a **separate memory space** (called **Script scope** in the browser debugger). *(I'll cover the global object in a later day.)*

---

## 5. The Temporal Dead Zone

> **TDZ:** the **time** between a `let`/`const` variable being **hoisted** and it being **initialised** with a value. During this time the variable **exists in memory but cannot be accessed.**

> **TDZ is about *time*, not position in the file.**

```js
const showValue = () => console.log(value); // written ABOVE the let
// showValue();  // would throw: called while value is still in the TDZ
let value = 5;
showValue();     // 5: called after initialisation, so it works
```

**Best way to avoid the TDZ:** always do declaration **and** initialisation at the **top of the scope**.

---

## 6. The errors hoisting causes

| Error | When it happens |
|---|---|
| **ReferenceError:** Cannot access 'a' before initialization | A `let` / `const` is used while it is still in the **TDZ** |
| **ReferenceError:** a is not defined | The variable was **never declared** |
| **TypeError:** getName is not a function | A function stored in a **`var`** is called before the line that assigns it |

---

## ⚡ Quick revision

1. Hoisting = memory allocated **before** execution. Nothing physically moves.
2. Function declarations are stored **in full**. `var` is **`undefined`**. `let`/`const` are in the **TDZ**.
3. `var f = () => {}` called early → **`TypeError`**.
4. **`undefined`** = declared, no value. **not defined** = never declared → `ReferenceError`.
5. TDZ is about **time**, not position. Avoid it by declaring and initialising at the top of the scope.

## 💻 Code
Run it with `node example.js`. See [example.js](./example.js).

## ✅ What I learned
-  Hoisting does not move code on top.
-  Why **var** give me undefined and **let/const** gave Error.

## ➡️ Next
**Day 4: Variable environment and how functions work**
