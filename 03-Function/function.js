"use strict";
// Function --   A function is a block of code used to perform a task.
function greet(name) {
    return "Hello " + name;
}
console.log(greet("VIRENDRA"));
// Example 1 ----->>>>  Add Two Numbers
function add(a, b) {
    return a + b;
}
console.log(add(2, 3));
// Example 2 ----->>>>  Check Even or Odd
function isEven(num) {
    return num % 2 === 0 ? "Even" : "Odd";
}
console.log(isEven(4));
// Example 3 ----->>>>  Find Maximum Number
function max(a, b) {
    return a > b ? a : b;
}
console.log(max(10, 20));
