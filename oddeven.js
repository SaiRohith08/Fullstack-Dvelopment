const prompt = require("prompt-sync")();

const x = Number(prompt("Enter a number: "));

if (x % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
