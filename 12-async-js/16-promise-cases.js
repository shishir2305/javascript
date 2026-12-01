
/*
========================================================
PROMISE RESOLVE, REJECT AND RETURN — COMMON CASES
========================================================

Definition:
A Promise represents the eventual success or failure of an
asynchronous operation.

We will cover:
1. Calling resolve multiple times
2. Calling reject after resolve
3. Using return inside the Promise executor
4. Passing multiple arguments to resolve/reject
5. Returning values from .then()
6. Returning a Promise from .then()
7. Throwing errors inside .then()
8. Returning nothing from .then()
9. resolve() vs return
*/


// ======================================================
// 1. CALLING resolve MULTIPLE TIMES
// ======================================================

const promise1 = new Promise((resolve, reject) => {
    resolve("First value");
    resolve("Second value");
    resolve("Third value");
});

promise1.then(console.log);

// Output: First value

// IMPORTANT:
// A Promise can settle only once.
// All subsequent resolve/reject calls are ignored.


// ======================================================
// 2. CALLING reject AFTER resolve
// ======================================================

const promise2 = new Promise((resolve, reject) => {
    resolve("Success");
    reject("Failure");
});

promise2
    .then(console.log)
    .catch(console.error);

// Output: Success

// Once fulfilled, the Promise cannot become rejected.


// ======================================================
// 3. USING return INSIDE THE PROMISE EXECUTOR
// ======================================================

const promise3 = new Promise((resolve, reject) => {
    return resolve("Hello");
});

promise3.then(console.log);

// Output: Hello

// return resolve() does two things:
// 1. Settles the Promise.
// 2. Exits the executor function.

// Compare:

const promise4 = new Promise((resolve) => {
    resolve("Hello");
    console.log("Executed");
});

// Output:
// Executed
// (Promise resolves with "Hello")

// resolve() does NOT stop execution.
// Use return resolve() if you want to exit immediately.


// ======================================================
// 4. PASSING MULTIPLE ARGUMENTS TO resolve / reject
// ======================================================

const promise5 = new Promise((resolve, reject) => {
    resolve("John", 25, "Developer");
});

promise5.then((value) => {
    console.log(value);
});

// Output: John

// Only the FIRST argument is used.
// Additional arguments are ignored.

// To pass multiple values, use an object or array.

const promise6 = new Promise((resolve) => {
    resolve({
        name: "John",
        age: 25,
        role: "Developer"
    });
});

promise6.then(console.log);

// Output: { name: "John", age: 25, role: "Developer" }


// ======================================================
// 5. RETURNING VALUES FROM .then()
// ======================================================

Promise.resolve(10)
    .then((value) => {
        return value * 2;
    })
    .then((value) => {
        console.log(value);
    });

// Output: 20

// Every .then() returns a NEW Promise.
// The returned value becomes the next Promise's
// fulfilled value.


// ======================================================
// 6. RETURNING A PROMISE FROM .then()
// ======================================================

Promise.resolve(10)
    .then((value) => {
        return Promise.resolve(value * 2);
    })
    .then((value) => {
        console.log(value);
    });

// Output: 20

// The next .then() waits for the returned Promise.
// Promise chaining automatically unwraps nested Promises.


// ======================================================
// 7. THROWING AN ERROR INSIDE .then()
// ======================================================

Promise.resolve("Success")
    .then((value) => {
        throw new Error("Something went wrong");
    })
    .then((value) => {
        console.log(value);
    })
    .catch((error) => {
        console.log(error.message);
    });

// Output: Something went wrong

// Throwing an error inside .then() rejects the
// Promise returned by that .then().


// ======================================================
// 8. RETURNING NOTHING FROM .then()
// ======================================================

Promise.resolve(10)
    .then((value) => {
        console.log(value);
        // No return statement.
    })
    .then((value) => {
        console.log(value);
    });

// Output:
// 10
// undefined

// No explicit return means the next Promise
// fulfills with undefined.


// ======================================================
// 9. resolve() vs return
// ======================================================

const promise7 = new Promise((resolve) => {
    return 100;
});

promise7.then(console.log);

// Output: undefined

// Returning 100 from the executor does NOT resolve
// the Promise. Only resolve() settles it.

const promise8 = new Promise((resolve) => {
    resolve(100);
});

promise8.then(console.log);

// Output: 100


/*
========================================================
QUICK REVISION
========================================================

1. A Promise settles only once. Further resolve/reject calls
   are ignored.

2. resolve() does not stop execution. return resolve()
   settles the Promise and exits the executor.

3. resolve(value1, value2) uses only value1.
   Use an object or array for multiple values.

4. Returning a value from .then() passes it to the next
   .then().

5. Returning a Promise from .then() makes the chain wait
   for that Promise.

6. Throwing an error inside .then() rejects the next Promise.

7. Returning nothing from .then() produces undefined.

8. Returning a value from the Promise executor does not
   resolve the Promise. You must call resolve().


FINAL MENTAL MODEL:
- Promise executor: resolve() / reject() settle the Promise.
- return: controls function execution, not Promise settlement.
- .then(): returns a new Promise.
- return inside .then(): determines the next Promise's value.
- throw inside .then(): rejects the next Promise.
*/
