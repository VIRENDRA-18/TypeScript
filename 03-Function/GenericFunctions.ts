

//   Works with any type

function identity<T>(value: T): T {
  return value;
}

identity<number>(10);
identity<string>("Hello");

// Example 1 ----->>>>   Get First Element from Array


function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

console.log(getFirstElement<number>([1, 2, 3]));     // 1
console.log(getFirstElement<string>(["a", "b"]));    // "a"



// Example 2 ---->>>>

function wrapInArray<T>(value: T): T[] {
  return [value];
}

console.log(wrapInArray<number>(5));      // [5]
console.log(wrapInArray<string>("Hi"));   // ["Hi"]