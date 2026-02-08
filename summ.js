const prompt = require("prompt-sync")();

const input = prompt("Enter an array of numbers (space separated): ");
const arr = input.split(" ").map(Number);
let sum = 0;

for (let i = 0; i< arr.length; i++) {
    sum += arr[i];
}

console.log('The sum of the array elements is: ' + sum);