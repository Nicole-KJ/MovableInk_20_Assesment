// Objects  ---------------------------------------------------------------
// Example:
const user = {
    name: "Keren",
    age: 29,
    pet: true,
    action: function(){
        console.log("I'm going to go nap.");
    }
};
// Constructor
class User {
    constructor(name, age, pet, action){
        this.name = name;
        this.age = age;
        this.pet = pet;
        this.action = action;
    }
}
 const user2 = new User("Lali",29,true,null);
 console.log(user);
 console.log(user2);

// Property Access: accessing and modifying properties
const dog = {breed:"Golden Retriver", sex: "M", name: "Kenshi", age: 1.25};
const dog2 = Object.create(dog);
dog2.breed = "Siberian Husky";
dog2.sex = "F";
dog2.name = "Kali";
dog2.age = 1.5;
const dogs = [dog,dog2];
console.log(dogs);

// dot notation
console.log(dog.name); // Output: Kenshi

// Bracket notation for when the key contains special characters or spaces
dog["name"] = "Kenshuan"; // modifies property
const key = "name";
console.log(dog[key]); // Dynamic access, output: Kenshuan

// delete property
//delete dog.sex;
console.log(dog.sex);
console.log(dog2.sex);

// Nested Objects ---------------------------------------------------------
const person = {
    id: 319,
    name: "Lali",
    dog: {
        breed: "Siberian Husky",
        name: "Kali",
        age: 1.5
    },
    phone: {
        personal: "12345678",
        work: "87654321"
    }
}

// Nested objects accessing data
// dot notation
console.log(person.dog.name); // output: Kali

// bracket notation
const target = "phone";
console.log(person[target]["personal"]);

// safe access
const city = person.location?.city;
console.log(city); //output undefined

// Destructuring -----------------------------------------------------------
//    Destructuring Objects
const cat = {name: "Gatalina", sex: "F"};
console.log(cat);
const {name, sex} = cat;
console.log(name);
const {name: petName} = cat;
console.log(petName);

//    Destructuring Nested Objects
const employee = {
    id: 101,
    employeeName: "Alice",
    contact:{
        email: "alice@test.com",
        phone: {
            work: "1234567",
            personal: "1234566"
        },
    }
};

const { id, employeeName, contact: { email, phone: {work, personal} } } = employee;
console.log(employeeName);
console.log(email);
console.log(personal);

// Object grouping
// Create an Array
const fruits = [
  {name:"apples", quantity:300},
  {name:"bananas", quantity:500},
  {name:"oranges", quantity:200},
  {name:"kiwi", quantity:150}
];

// Callback function to Group Elements
function myCallback({ quantity }) {
  return quantity > 200 ? "ok" : "low";
}

// Group by Quantity
const result = Object.groupBy(fruits, myCallback);
console.log(result)