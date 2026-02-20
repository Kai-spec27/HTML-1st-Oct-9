// console.log("Hello, World!");
// console.log("This is my first JavaScript file.");

// window.alert("Welcome to my website!");
// window.alert("Enjoy your stay!");

// document.getElementById("myH1").textContent = "Welcome to My Website";
// document.getElementById("myP1").textContent = "This is a simple webpage created using HTML, CSS, and JavaScript.";

//variable = is a container that stores data values
//           behaves as if it was the value that it contains


// let x;
// x = 100;
// console.log(x); 

// let age = 25;
// let year = 2024;
// let gpa = 2.15;

// let firstName = "John";
// let favoriteFood = "Pizza";
// let email = "rosete6.yt@gmail.com";

// let online = false;
// let forSale = true;
// let isStudent = true;
 
// let fullName = "Keith Rosete";
// let age = 22;
// let student = false;

// document.getElementById("p1").textContent = `My Name is ${fullName}`;
// document.getElementById("p2").textContent =  `I am ${age} years old.`;
// document.getElementById("p3").textContent = `Student: ${student}`;

//How to accept user input
//1. Easy way = window prompt()
//2. Professional way = HTML form textbox

// let username;

// username = window.prompt("Enter your name: ");

// console.log(username);

// let username;

// document.getElementById("submit").onclick = function(){
//     username = document.getElementById("text").value;
//     document.getElementById("myH1").textContent = `Welcome, ${username}!`;

// }

// TYPE CONVERSION = change the datatype of a value to another datatype
//                   (string, number, boolean)

// let age = window.prompt("How old are you?: ");
// age = Number(age);
// age += 1;

// console.log(age, typeof age);

// let x;
// let y;
// let z;

// x = Number(x);
// y = String(y);
// z = Boolean(z);

// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

//constant = a variable that cannot be changed

let pi = 3.14159;
let radius;
let circumference;

radius = window.prompt(`Enter the radius of the circle`);
radius = Number(radius);

circumference = 2 * pi * radius;

console.log(`The circumference is ${circumference}`); 



 