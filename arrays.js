// map() Example question: Double every number
const nums = [1,2,3,4];
const doubled = nums.map(n => n * 2);
console.log(doubled);

// filter() Example question: Filter the active users
const users = [{name: "john", active: true},{name: "Sarah", active: false},{name: "Luke", active: true}];
//const activeUsers = users.filter(user => user.active);
//console.log(activeUsers);
// how do I print just the names? deconstructing?
const activeUsers = users.filter(user => user.active).map(user => user.name);
console.log(activeUsers);

// filter() Example question: Find user by Id 2
const users2 = [
 {id:1,name:"John"}, {id:2,name:"Sarah"}, {id:3,name:"Mike"}];
const userId2 = users2.filter(user => user.id == 2);
console.log(userId2);

// reduce()  Count occurances
const letters = ["a","b","c","b","c","d","b"];
const countedLetters = letters.reduce((acc, letter) => {
    acc[letter] = (acc[letter] || 0) + 1;
    return acc;
}, {});
console.log(countedLetters);

// reduce() Example question: sum all numbers in array
const myNums = [1,2,3,4,3,5,7,3];
const sum = myNums.reduce((acc, value) => acc + value, 0);
// acc storescurrent total & value is the current element being processed, 0 is the initial value of the accumulator
console.log(sum);

// Example question: Find largest number
const numbers = [10, 4, 8, 25, 3];
const maxNumber = Math.max(...numbers);
console.log(maxNumber);

// Example question: Remove duplicates
const items = [1,2,3,4,2,3,5];
const unique = [...new Set(items)]; //const unique = [...new Set(arr)];
console.log(unique);

