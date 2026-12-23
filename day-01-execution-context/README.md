# Day 1: JavaScript Fundamentals 
## 1. What is JavaScript?
 
**Definition:** JavaScript is a high-level, dynamically typed, interpreted (JIT-compiled), synchronous, single-threaded, multi-paradigm programming language. It was created to add interactivity and logic to web pages, and it now also runs outside the browser through engines like V8 and runtimes like Node.js.
 
### Every word of that definition explained
 
| Term | What it means | Example |
|---|---|---|
| **High-level** | You write human-readable code. You don't manage memory, registers or CPU instructions. The engine allocates memory and a garbage collector cleans it up. | `let name = "Janki"` with no memory address needed |
| **Dynamically typed** | Types are checked at **runtime**, not before running. A variable can hold any type and change type later. | `let x = 5; x = "five";` is allowed |
| **Interpreted (JIT-compiled)** | Code runs without a separate compile step by you. Modern engines translate it to bytecode, then compile the hot (frequently used) parts to machine code while the program runs (*Just-In-Time*). | You run the file directly |
| **Synchronous** | By default, one line finishes before the next starts. | Code runs top to bottom |
| **Single-threaded** | One **call stack**, so it does one thing at a time. | A long loop blocks everything |
| **Multi-paradigm** | Supports several programming styles: procedural, object-oriented (prototype-based), functional, and event-driven. | Functions are values; objects inherit via prototypes |
 
> **Wait, if it's single-threaded and synchronous, how does `setTimeout` or `fetch` work?**
> The language itself runs one thing at a time. The **runtime** (browser or Node) handles waiting tasks in the background and hands the results back through the **event loop** (see question 4).

## 2. A little history and ECMAScript
> JavaScript was created by Brendan Eich at Netscape in 1995. It was standardised as ECMAScript so every browser would behave the same. ECMAScript is the specification, and JavaScript is the implementation of it. The big modern update was ES6 in 2015, and the language has had a new version every year since.

## 3. How does JavaScript work internally? (The JS Engine)
 
A **JavaScript engine** is the program that reads your JS code and executes it. Browsers and Node.js include one.

### Inside the engine
 
```
Your code
   ↓
1. Parsing         → reads the code, checks syntax
   ↓
2. AST             → Abstract Syntax Tree (the code as a tree structure)
   ↓
3. Interpreter     → turns the AST into bytecode and starts running it quickly
   ↓
4. Optimising JIT  → finds "hot" code (run many times) and compiles it
   compiler           to fast machine code
   ↓
Your program runs
```
 
Two main parts inside the engine:
 
| Part | Job |
|---|---|
| **Memory Heap** | Where objects and data are stored (memory allocation) |
| **Call Stack** | Where function calls are tracked and executed, one at a time |
 
### Garbage collection
You never free memory yourself. The engine's **garbage collector** finds objects that can no longer be reached and clears them. It uses an algorithm called **mark-and-sweep**.

### Execution contexts
When code runs, the engine creates an **execution context** (a global one, then one per function call) and manages them on the call stack. *(We'll go deeper on this in a later day.)*

## 4. What is the JavaScript Runtime?
 
The **engine alone can only run JavaScript**. It can't set timers, fetch data, touch the DOM or read files. The **runtime** is the full environment that adds these abilities.
 
### Runtime = Engine + extra pieces
 
```
┌─────────────── JavaScript Runtime ───────────────┐
│                                                  │
│  JS Engine          Web APIs / Node APIs         │
│  ├─ Memory Heap     ├─ setTimeout                │
│  └─ Call Stack      ├─ DOM                       │
│                     ├─ fetch                     │
│                     └─ fs, http (Node)           │
│                                                  │
│  Callback (Task) Queue     Microtask Queue       │
│            ↘                  ↙                  │
│               ★ Event Loop ★                     │
└──────────────────────────────────────────────────┘
```
 
### The pieces
- **Web APIs (browser) / Node APIs:** features provided by the environment, **not** by the JavaScript language. `setTimeout`, `fetch` and the DOM are not part of the engine.
- **Callback (task) queue:** where finished async callbacks wait, such as timers and events.
- **Microtask queue:** where promise callbacks wait. It has **higher priority** than the callback queue.
- **Event loop:** keeps checking whether the call stack is empty. If it is, it pushes the next waiting callback onto the stack.
 
### Browser vs Node.js
| | Browser | Node.js |
|---|---|---|
| Engine | V8 (Chrome), SpiderMonkey (Firefox), JavaScriptCore (Safari) | V8 |
| Extras | DOM, `window`, `fetch`, `localStorage` | `fs`, `http`, `process`, libuv |

## 5. What is V8?
 
> **Small correction to a common phrase:** V8 is an **engine**, not a runtime. **Node.js** is the runtime that *uses* V8.
 
- **V8** is Google's open-source JavaScript (and WebAssembly) engine, written in **C++**.
- It first shipped with **Chrome in 2008**.
- It powers **Chrome, Microsoft Edge, Node.js and Deno**.
- It's fast because it uses **JIT compilation** instead of only interpreting.
 
### Inside V8 (simplified)
| Component | Role |
|---|---|
| **Parser** | Turns source code into an AST |
| **Ignition** | The interpreter. Produces and runs bytecode |
| **TurboFan** | The optimising compiler. Turns hot code into fast machine code |
| **Garbage collector (Orinoco)** | Cleans up memory that's no longer used |
 
Newer V8 versions add extra compiler tiers between Ignition and TurboFan to speed up warm-up.
 
### If optimisation guesses wrong
TurboFan makes assumptions, such as "this variable is always a number". If it later gets a string, V8 throws away the optimised code and falls back to bytecode. This is **deoptimisation**, one reason consistent types make code faster.
 
### Other engines
| Engine | Used in |
|---|---|
| V8 | Chrome, Edge, Node.js, Deno |
| SpiderMonkey | Firefox |
| JavaScriptCore | Safari (and Bun) |

## ⚡ Quick revision
 
1. **JS** = high-level, dynamically typed, JIT-compiled, single-threaded, multi-paradigm
2. **History:** Brendan Eich, Netscape, 1995, 10 days → standardised as **ECMAScript**; big update **ES6 (2015)**
3. **Engine:** parse → AST → bytecode → optimised machine code (JIT), plus a heap, a call stack and garbage collection
4. **Runtime:** engine + Web/Node APIs + queues + event loop
5. **V8:** Google's C++ engine behind Chrome and Node.js. **Engine ≠ runtime**

## ✅ What I learned
- I never knew how the JS engine works behind the scenes.
