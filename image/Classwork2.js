//1. Multiply by 3, then select numbers greater than 30
let numbers = [5, 10, 15, 20, 25, 30];

let tripled = numbers.map(function (num) {
  return num * 3;
});

let greaterThan30 = tripled.filter(function (num) {
  return num > 30;
});

console.log(greaterThan30);

//2. Enter five numbers, square them, then find the sum
let enteredNumbers = [];

for (let i = 1; i <= 5; i++) {
  let value = Number(prompt("Enter number " + i + ":"));
  enteredNumbers.push(value);
}

let squared = enteredNumbers.map(function (num) {
  return num * num;
});

let sum = squared.reduce(function (total, num) {
  return total + num;
}, 0);

console.log("Squared numbers:", squared);
console.log("Sum of squares:", sum);

//3. Select names with more than four characters, convert to uppercase, and join with commas
let names = ["Ada", "Emmanuel", "John", "Precious", "Joy", "Samuel"];

let longNames = names.filter(function (name) {
  return name.length > 4;
});

let upperNames = longNames.map(function (name) {
  return name.toUpperCase();
});

console.log(upperNames.join(", "));

//4. Select even numbers, multiply by 5, find total, and reverse
let sequenceNumbers = [2, 5, 8, 11, 14, 17, 20, 23];

let evenNumbers = sequenceNumbers.filter(function (num) {
  return num % 2 === 0;
});

let multiplied = evenNumbers.map(function (num) {
  return num * 5;
});

let total = multiplied.reduce(function (sum, num) {
  return sum + num;
}, 0);

let reversed = multiplied.slice().reverse();

console.log("Multiplied Array:", multiplied);
console.log("Total:", total);
console.log("Reversed Array:", reversed);

//5. Enter five numbers separated by commas, process them, and reverse
let input = prompt("Enter five numbers separated by commas:");

let parsedNumbers = input.split(",").map(function (item) {
  return Number(item.trim());
});

let greaterThan10 = parsedNumbers.filter(function (num) {
  return num > 10;
});

let doubled = greaterThan10.map(function (num) {
  return num * 2;
});

let doubledTotal = doubled.reduce(function (sum, num) {
  return sum + num;
}, 0);

console.log("Doubled Numbers:", doubled.join(" - "));
console.log("Total:", doubledTotal);
console.log("Reversed:", doubled.slice().reverse());
4, 12, 8, 15, 20