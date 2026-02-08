const prompt = require("prompt-sync")();

const x = String(prompt("Enter a word: "));

let l = 0;
let r = x.length - 1;
let isPalindrome = true;

while (l < r) {
    if (x[l] !== x[r]) {
        isPalindrome = false;
        break;
    }
    l++;
    r--;
}
if (isPalindrome) {
    console.log(`${x} is a palindrome.`);
} else {
    console.log(`${x} is not a palindrome.`);
}
