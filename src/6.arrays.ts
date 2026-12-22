// let numbers = [1, 2, '3']; // valid in JavaScript
let numbers: number[] = [1, 2, 3];
// let numbers = []; // any[]

console.log(numbers[0]);
console.log(numbers[1]);
console.log(numbers[2]);

// Code completion
numbers.forEach(number => console.log(number.toFixed(2)));