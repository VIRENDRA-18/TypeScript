
// Example 1  --->>>>   Filter Even Numbers

const getEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter(num => num % 2 === 0);
};

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]


// Example 2  --->>>>  Sum of Array

const sumArray = (numbers: number[]): number => {
  return numbers.reduce((total, num) => total + num, 0);
};

console.log(sumArray([1, 2, 3, 4, 5])); // 15