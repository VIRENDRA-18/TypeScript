"use strict";
//   Works with any type
function identity(value) {
    return value;
}
identity(10);
identity("Hello");
// Example 1 ----->>>>   Get First Element from Array
function getFirstElement(arr) {
    return arr[0];
}
console.log(getFirstElement([1, 2, 3])); // 1
console.log(getFirstElement(["a", "b"])); // "a"
// Example 2 ---->>>>
function wrapInArray(value) {
    return [value];
}
console.log(wrapInArray(5)); // [5]
console.log(wrapInArray("Hi")); // ["Hi"]
