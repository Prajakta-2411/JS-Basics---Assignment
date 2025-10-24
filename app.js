let shoppingList = [
  "Milk",
  "Eggs",
  "Bread",
  ["Apples", "Bananas", "Oranges"],
  ["Potatoes", "Tomatoes", "Onions"],
];

// fetch the first item
let firstItem = shoppingList[0];
console.log("First item:", firstItem);

// push method - add carrot to the list
shoppingList.push("Carrot");
console.log("After pushing Carrot:", shoppingList);

// pop method
console.log("before pop method :", shoppingList);
let poppedItem = shoppingList.pop();
console.log("Popped item:", poppedItem);
console.log("after Pop item:", shoppingList);

// remove tomatoes and onions from the list
console.log("Before removing tomatoes and onions:", shoppingList[4]);
let updatedList = shoppingList[4].splice(1, 2, "cucumber", "Bell pepper");
console.log(
  "After removing tomatoes and onions and adding the cucumber and bell pepper at thier position:",
  shoppingList[4]
);

let student = {
  name: "Amit",
  age: 20,
  grade: "A",
  address: {
    street: "123 Main St",
    city: "Anytown",
    country: "India",
  },
};

// fetch student name
let studentName = student.name;
console.log("Student Name:", studentName);

// add a new property phone
student.phone = "123-456-7890";
console.log("After addding new property:", student);

// remove grade property
console.log("before remove grade property:", student);
delete student.grade;
console.log("after remove grade property:", student);

// update age
let updatedAge = 21;
student.age = updatedAge;
console.log("After updating age:", student);

// Conditionals assignment
function checkNumber(number) {
  if (number > 0) {
    console.log("number is a positive number.");
  } else if (number < 0) {
    console.log("number is a negative number.");
  } else {
    console.log("number is zero.");
  }
}
checkNumber(1);
checkNumber(-1);
checkNumber(0);

// else if with student grades
let score = 85;
if (score >= 90 && score <= 100) {
  console.log("Grade A");
} else if (score >= 80 && score >= 89) {
  console.log("Grade B");
} else if (score >= 70 && score >= 79) {
  console.log("Grade C");
} else if (score >= 60 && score >= 69) {
  console.log("Grade D");
} else {
  console.log("Grade F");
}

// truthy and falsy concept
function checkTruthyFalsy(value) {
  if (value !== "") {
    console.log("truthy");
  } else {
    console.log("falsy");
  }
}
checkTruthyFalsy("Hello");
checkTruthyFalsy("");
