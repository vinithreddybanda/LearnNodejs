
# Node.js Architecture

## Single‑Threaded and Non‑Blocking I/O

***

## 1. What “Architecture” Means Here

When we say **Node.js architecture**, we mean:

*   How Node.js **executes code**
*   How it **handles multiple users**
*   How it performs **I/O operations** like:
    *   File access
    *   Network requests
    *   Database calls

This is about **design**, not syntax.

***

## 2. Single‑Threaded: What It Actually Means

### What is a Thread?

A **thread** is a single sequence of execution inside a process.

Very simple definition:

*   **One thread = one thing at a time**

***

### Node.js is Single‑Threaded (Important)

Node.js runs JavaScript using **one main thread**.

That means:

*   One call stack
*   One execution context
*   One JavaScript engine instance

At first glance, this sounds:

*   Slow
*   Dangerous
*   Not scalable

But this is where **non‑blocking I/O** changes everything.

***

### Why Node.js Chose Single‑Threaded

Traditional servers (Java, .NET):

*   Create **one thread per request**
*   Threads are heavy
*   Context switching is expensive
*   High memory usage

Node.js instead says:

*   “I will use **one thread**”
*   “But I will **never block it**”

This design is **intentional**, not a limitation.

***

## 3. Blocking vs Non‑Blocking (Core Concept)

### Blocking Operation

A **blocking operation**:

*   Starts a task
*   Waits until it finishes
*   Does nothing in between

Example conceptually:

    Read file
    (wait)
    (wait)
    (wait)
    Continue execution

If one user blocks the thread:

*   All other users wait
*   Server becomes slow

***

### Non‑Blocking Operation

A **non‑blocking operation**:

*   Starts a task
*   Delegates it
*   Immediately continues execution

Example:

    Start file read
    Move on to next task
    Handle other requests
    Come back when file is ready

Node.js uses **non‑blocking I/O everywhere**.

***

## 4. Non‑Blocking I/O in Node.js

### What is I/O?

**I/O (Input/Output)** includes:

*   Reading files
*   Writing files
*   Database access
*   Network calls
*   API requests

These operations are:

*   Slow compared to CPU
*   Unpredictable in time

***

### How Node.js Handles I/O

Node.js does **not** execute I/O on the main thread.

Instead:

*   JavaScript starts the operation
*   Node.js offloads it to the system
*   Registers a callback or promise
*   Continues execution

The main thread stays **free**.

***

## 5. Core Components of Node.js Architecture

Let’s understand the internal stack.

### 1. V8 JavaScript Engine

*   Executes JavaScript
*   Converts JS to machine code
*   Fast execution

***

### 2. Call Stack

*   Executes JavaScript functions
*   One stack
*   One execution path

Only **synchronous code** runs here.

***

### 3. Node APIs

*   Timers
*   File system
*   HTTP
*   Crypto
*   Networking

These APIs are **not JavaScript**.
They are written in **C/C++**.

***

### 4. libuv (Very Important)

**libuv** is the heart of Node.js concurrency.

It provides:

*   Event loop
*   Thread pool
*   Async I/O handling

JavaScript does **not** manage threads.
**libuv** does.

***

### 5. Event Loop

*   Coordinates everything
*   Decides what runs next
*   Handles callbacks and promises

We will detail this next.

***

## 6. Event Loop: High‑Level Understanding

The **event loop** is a loop that:

*   Watches for completed async operations
*   Pushes their callbacks to execution
*   Keeps the program alive

Simple idea:

*   “When something finishes, tell me”
*   “I will handle it when the main thread is free”

***

### Event Loop Responsibilities

*   Executes callbacks
*   Executes promise resolutions
*   Processes timers
*   Handles I/O completion

All without blocking.

***

## 7. Flow of a Request (Very Important)

Let’s see a real scenario.

### Example: HTTP Request

1.  Client sends request
2.  Node.js receives request
3.  JavaScript handler runs on call stack
4.  Database query starts
5.  Query is delegated to system
6.  Main thread continues handling other users
7.  Database finishes
8.  Callback/promise is queued
9.  Event loop pushes it to call stack
10. Response sent to client

Key point:
**The thread never waited**

***

## 8. How Node.js Handles Thousands of Users

Because:

*   One request does not block another
*   I/O does not freeze execution
*   Work is event‑driven

Node.js can:

*   Handle many concurrent connections
*   With low memory usage
*   On fewer resources

This is why Node.js is used heavily in:

*   APIs
*   Microservices
*   Real‑time apps

***

## 9. Is Node.js Truly Single‑Threaded?

Important clarification.

### JavaScript execution:

*   Single‑threaded

### Behind the scenes:

*   Thread pool exists
*   Used for:
    *   File system
    *   Crypto
    *   DNS

This is managed by **libuv**, not JavaScript.

JavaScript never touches threads directly.

***

## 10. CPU‑Intensive Tasks and Limitations

Node.js is **not good** at:

*   Heavy computations
*   Long CPU loops
*   Blocking algorithms

Why?

*   They block the single thread

Solutions (later topics):

*   Worker Threads
*   Child processes
*   Microservices

***

## 11. Why This Architecture Matters

Because it explains:

*   Why callbacks exist
*   Why promises exist
*   Why async/await exists
*   Why blocking code is dangerous
*   Why Node.js is fast for I/O but weak for CPU

Everything later depends on this.

***

## Final Summary (Lock This Concept)

*   Node.js uses **one main thread**
*   JavaScript execution is **single‑threaded**
*   I/O operations are **non‑blocking**
*   Heavy work is delegated outside JS
*   Event loop coordinates execution
*   This design enables **high scalability**

***


