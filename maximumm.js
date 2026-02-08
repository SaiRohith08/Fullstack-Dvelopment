const prompt = require("prompt-sync")();

const input = prompt("Enter an array of numbers (space separated): ");
const arr = input.split(" ").map(Number);

max = -1;

for (let i = 0; i < arr.length - 1; i++) {
    if(arr[i] > max) {
        max = arr[i];
    }
}

console.log(`The maximum value in the array is: ${max}`);