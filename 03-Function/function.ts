
// Function --   A function is a block of code used to perform a task.


function greet(name: string): string {
  return "Hello " + name;
}
console.log(greet("VIRENDRA"));

// Example 1 ----->>>>  Add Two Numbers

function add(a: number, b: number): number {
  return a + b;
}

console.log(add(2, 3)); 


// Example 2 ----->>>>  Check Even or Odd

function isEven(num: number): string {
  return num % 2 === 0 ? "Even" : "Odd";
}

console.log(isEven(4)); 


// Example 3 ----->>>>  Find Maximum Number

function max(a: number, b: number): number {
  return a > b ? a : b;
}

console.log(max(10, 20)); 