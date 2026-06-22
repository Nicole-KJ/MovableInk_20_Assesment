// Reverse String
const string = "Movable Ink";
function reverseString(str){
    return str.split('').reverse().join('');
}
console.log(reverseString(string));

// Palindrome check
function isPalindrome(str){
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}
console.log(isPalindrome("racecar"));
console.log(isPalindrome("hello"));

// Count characters
const word = "Keren Jimenez";
console.log(word.length);
// using reduce()
const word2 = [...word].reduce((acc,char) =>{
    acc[char] = (acc[char] || 0) + 1;
    return acc;
}, {});
console.log(word2);
// Count characters excluding spaces only letters
const noSpace = word.replace(/\s/g, "").length;
console.log(noSpace);
// Count occurances of each character in a string
const counts = {};
for (const char of word){
    counts[char] = (counts[char] || 0) +1;
}
console.log(counts);

// Capitalize words
const word3 = "Hello World!"
const caps = word3.toUpperCase();
console.log(caps);

// String to array
const name = "Movable Ink";
const arr = [...name];
console.log(arr);
