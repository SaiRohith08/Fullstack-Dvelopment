const prompt = require("prompt-sync")();

const x = String(prompt("Enter a word: "));

let r = x.split('').reverse().join('');

console.log(`Reversed: ${r}`);