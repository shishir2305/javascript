
/*
====================================================
1. HIGHER-ORDER FUNCTION (HOF)
====================================================

Definition:
A Higher-Order Function is a function that does at
least one of the following:

1. Accepts another function as an argument.
2. Returns another function as its result.

In simple words:
A function that works with other functions is called
a Higher-Order Function.
*/


// ==================================================
// 2. HOF: ACCEPTING A FUNCTION AS AN ARGUMENT
// ==================================================

function greet(name) {
    return `Hello, ${name}`;
}

// processUser is a Higher-Order Function because
// it accepts another function (callback) as an argument.

function processUser(callback) {
    const result = callback("Shishir");
    console.log(result);
}

// Passing greet as a function argument.
// greet is the callback function.
processUser(greet);

// Output: Hello, Shishir


// ==================================================
// 3. HOF: RETURNING ANOTHER FUNCTION
// ==================================================

// multiplier is a Higher-Order Function because
// it returns another function.

function multiplier(x) {
    return function (y) {
        return x * y;
    };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15

// Note:
// The returned function remembers the value of x.
// This behavior is called CLOSURE.


// ==================================================
// 4. CALLBACK FUNCTION VS HOF
// ==================================================

/*
Callback Function:
A function passed as an argument to another function.

Higher-Order Function:
A function that accepts another function as an
argument OR returns another function.

They are NOT the same thing.
*/

// greet is a callback when passed to processUser.
// processUser is the Higher-Order Function.


// ==================================================
// 5. BUILT-IN HIGHER-ORDER ARRAY METHODS
// ==================================================

const numbers = [1, 2, 3, 4, 5];

/*
map():
- Accepts a callback function.
- Executes it for every array element.
- Returns a NEW array containing transformed elements.
*/

const doubled = numbers.map(num => num * 2);

console.log(doubled); // [2, 4, 6, 8, 10]


/*
filter():
- Accepts a callback function.
- Returns a NEW array containing elements
  that satisfy the given condition.
*/

const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers); // [2, 4]


/*
reduce():
- Accepts a callback function.
- Reduces an array into a single accumulated value.
- The accumulator stores the intermediate result.
*/

const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);

console.log(sum); // 15


/*
forEach():
- Accepts a callback function.
- Executes it for every array element.
- Returns undefined.
*/

numbers.forEach(num => {
    console.log(num);
});


/*
find():
- Returns the FIRST element that satisfies a condition.
- Returns undefined if no element matches.
*/

const firstEven = numbers.find(num => num % 2 === 0);

console.log(firstEven); // 2


/*
some():
- Returns true if AT LEAST ONE element satisfies
  the given condition.
*/

const hasEven = numbers.some(num => num % 2 === 0);

console.log(hasEven); // true


/*
every():
- Returns true if ALL elements satisfy
  the given condition.
*/

const allPositive = numbers.every(num => num > 0);

console.log(allPositive); // true


// ==================================================
// 6. OTHER COMMON EXAMPLES
// ==================================================

/*
setTimeout():
A Higher-Order Function because it accepts
a callback function as an argument.
*/

setTimeout(() => {
    console.log("Executed after 1 second");
}, 1000);


// ==================================================
// 7. WHY DO WE USE HIGHER-ORDER FUNCTIONS?
// ==================================================

/*
1. Code Reusability:
   Avoid writing repetitive logic.

2. Abstraction:
   Separate what needs to be done from how it is done.

3. Cleaner Code:
   Write concise and readable code.

4. Functional Programming:
   Enables patterns like function composition
   and immutability.

*/


// ==================================================
// 8. INTERVIEW QUICK REVISION
// ==================================================

/*
Q1. Is map() a Higher-Order Function?
Ans: Yes, because it accepts a callback function.

Q2. Is a callback the same as a HOF?
Ans: No. A callback is passed as an argument.
     A HOF accepts or returns a function.

Q3. Is every function accepting arguments a HOF?
Ans: No. It must accept a FUNCTION or return a FUNCTION.

Q4. Is setTimeout() a HOF?
Ans: Yes, because it accepts a callback.

Q5. Can a HOF return a function?
Ans: Yes. Example: multiplier().

Q6. What is a closure in the multiplier example?
Ans: The returned function remembers variables
     from its outer function's lexical scope.
*/
