// 1 Empty array (Literal notation) //
let studentNames1 = [];

// 2 Empty array (Object notation) //
let studentNames2 = new Array();

// 3 Strings array //
let fruits = ["Apple", "Banana", "Mango", "Orange"];

// 4 Numbers array //
let numbers = [10, 20, 30, 40, 50];

// 5 Boolean array //
let flags = [true, false, true, false];

// 6 Mixed array //
let mixedArray = ["Fatima", 20, true, "Student"];

// 7 Qualifications array //
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write(`<h1> Qualification </h1> <br><br>
    1) ${qualifications[0]}
    2) ${qualifications[1]}
    3) ${qualifications[2]}
    4) ${qualifications[3]}
    5) ${qualifications[4]}
    6) ${qualifications[5]}
    7) ${qualifications[6]}
    8) ${qualifications[7]}`);

    // problem 8
let student = ["Ali", "Sara", "Ahmed"];
let score = [400, 350, 450];
let totalMarks = 500;

document.write(`<h3> Problem 8 </h3>`);
document.write(`Score of ${student[0]} is ${score[0]}. Percentage: ${(score[0] / totalMarks) * 100}% <br>`);
document.write(`Score of ${student[1]} is ${score[1]}. Percentage: ${(score[1] / totalMarks) * 100}% <br>`);
document.write(`Score of ${student[2]} is ${score[2]}. Percentage: ${(score[2] / totalMarks) * 100}% <br><br>`);

//problem 9
let colors = [" Red ", " Green ", " Pink "];
document.write(`<b>Initial Colors:</b> ${colors} <br><br>`)
// a) Add color to beginning
let addStart = prompt("Which color do you want to add at the beginning?");
colors.unshift(addStart);
document.write(`<b>After adding at beginning:</b> ${colors} <br><br>`)
// b) Add color to end
let addEnd = prompt("Which color do you want to add at the end?");
colors.push(addEnd);
document.write(`<b>After adding at end:</b> ${colors} <br><br>`)
// c) Add two more colors to beginning
colors.unshift(" Yellow ", " Purple ");
document.write(`<b>After adding two colors at beginning:</b> ${colors} <br><br>`)
// d) Delete first color
colors.shift();
document.write(`<b>After deleting first color:</b> ${colors} <br><br>`)
// e) Delete last color
colors.pop();
document.write(`<b>After deleting last color:</b> ${colors} <br><br>`)


//problem no 10

let scores = [320, 230, 480, 120];
console.log("Scores of Students:", scores);

scores.sort(function(a, b) {
  return a - b;  
});
console.log("Ordered Scores of Students:", scores);

//problem no 11

let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(2, 4);

console.log("Cities list:", cities);
console.log("Selected cities list:", selectedCities);

// problem no 12

var arr = ["This ", " is ", " my ", " cat"];
let sentence = arr.join("");
console.log(sentence);

//problem n0 13
// Create array and add devices one by one
let devices = [];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

console.log("Devices:", devices);

console.log("Out:");
console.log(devices.shift()); 
console.log("Out:");
console.log(devices.shift()); 
console.log("Out:");
console.log(devices.shift()); 
console.log("Out:");

//problem 14
// Create array and add values one by one
let items = [];
items.push("bags");
items.push("shoes");
items.push("makeup");
items.push("pen");

console.log("Items:", items);

// Remove in LIFO order: last one added comes out first
console.log("Out:");
console.log(bags.pop()); 
console.log("Out:");
console.log(shoes.pop());
console.log("Out:");
console.log(makeup.pop()); 
console.log("Out:");
console.log(pen.pop());


