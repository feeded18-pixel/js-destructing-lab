// ==============================
// STEP 2: ARRAY DESTRUCTURING
// ==============================

const numbers = [10, 20, 30, 40];

// Basic destructuring
const [a, b] = numbers;
console.log("a:", a); // 10
console.log("b:", b); // 20

// Skipping elements
const [first, , third] = numbers;
console.log("first:", first); // 10
console.log("third:", third); // 30



// ==============================
// STEP 3: OBJECT DESTRUCTURING
// ==============================

const user = {
  name: "John",
  age: 25,
  city: "Manila"
};

const { name, age } = user;
console.log("name:", name);
console.log("age:", age);



// ==============================
// STEP 4: ADVANCED DESTRUCTURING
// ==============================

const person = {
  fullname: "Jane Doe",
  address: {
    city: "Quezon City",
    zip: 1100
  }
};

// Nested destructuring
const { fullname, address: { city } } = person;
console.log("fullname:", fullname);
console.log("city:", city);

// Default value
const { country = "Philippines" } = person;
console.log("country:", country);

// Renaming variable
const { fullname: fullNameAlias } = person;
console.log("alias:", fullNameAlias);



// ==============================
// STEP 5: DESTRUCTURING IN FUNCTIONS
// ==============================

function displayUser({ name, age }) {
  console.log(`User: ${name}, Age: ${age}`);
}

displayUser(user);



// ==============================
// EXTRA TEST OUTPUT
// ==============================

console.log("Lab finished successfully!");