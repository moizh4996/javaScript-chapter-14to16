//Question - 01
var studentNames = [];
// Question - 02

var studentNames = new Array();

//Question - 03

var fruits = ["Apple", "Banana", "Mango"];


//Question - 04

var numbers = [10, 20, 30, 40];


//Question - 05

var flags = [true, false, true, false];

//Question - 06

var mixedArray = ["Moiz", 25, true, null];

//Question - 08
// Store student names in an array
var studentNames = ["Ali", "Sara", "Ahmed"];

// Store student scores in another array
var studentScores = [420, 380, 450];  // out of 500

// Total marks for each student
var totalMarks = 500;

// Loop through the arrays to display results
for (var i = 0; i < studentNames.length; i++) {
    var percentage = (studentScores[i] / totalMarks) * 100;

    console.log("Score of " + studentNames[i] + " is " + studentScores[i] +
                ". Percentage: " + percentage.toFixed(2) + "%");
}

//Question - 09
// Step 1: Initialize an array with color names
var colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

// Display initial array
document.write("<b>Initial Colors:</b> " + colors + "<br><br>");

// a. Add color at beginning
var colorAtBeginning = prompt("Which color do you want to add at the beginning?");
colors.unshift(colorAtBeginning);
document.write("<b>After adding at beginning:</b> " + colors + "<br><br>");

// b. Add color at end
var colorAtEnd = prompt("Which color do you want to add at the end?");
colors.push(colorAtEnd);
document.write("<b>After adding at end:</b> " + colors + "<br><br>");

// c. Add two more colors at beginning
colors.unshift("Orange", "Pink");
document.write("<b>After adding 2 more colors at beginning:</b> " + colors + "<br><br>");

// d. Delete first color
colors.shift();
document.write("<b>After deleting first color:</b> " + colors + "<br><br>");

// e. Delete last color
colors.pop();
document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

// f. Add color at desired index
var addIndex = prompt("At which index do you want to add a color?");
var addColor = prompt("Enter the color name you want to add:");
colors.splice(addIndex, 0, addColor);
document.write("<b>After adding color at index " + addIndex + ":</b> " + colors + "<br><br>");

// g. Delete color(s) from desired index
var delIndex = prompt("At which index do you want to delete color(s)?");
var delCount = prompt("How many colors do you want to delete?");
colors.splice(delIndex, delCount);
document.write("<b>After deleting " + delCount + " color(s) from index " + delIndex + ":</b> " + colors + "<br><br>");


//Question - 10
// Store student scores in an array
var scores = [320, 230, 480, 120];

// Display original scores
document.write("<b>Scores of Students:</b> " + scores + "<br><br>");

// Sort scores in ascending order
scores.sort(function(a, b) {
    return a - b;
})+"<br>";

// Display sorted scores
document.write("<b>Ordered Scores of Students:</b> " + scores +"<br>");

//Question - 11
// Initialize an array with city names
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// Copy 3 elements from cities to selectedCities (starting from index 1 to 3)
var selectedCities = cities.slice(1, 4);

// Display both arrays
document.write("<b>All Cities:</b> " + cities + "<br><br>");
document.write("<b>Selected Cities:</b> " + selectedCities +"<br>");

//Question - 12
// Given array
var arr = ["This", "is", "my", "cat"];

// Join array elements into a single string with spaces
var singleString = arr.join(" ");

// Display the original array and the joined string
document.write("<b>Array:</b> " + arr + "<br><br>");
document.write("<b>String:</b> " + singleString +"<br>");

//Question - 13
// Create an empty array
var queue = [];

// Store values one by one (FIFO style)
queue.push("Keyboard");
queue.push("Mouse");
queue.push("Printer");
queue.push("Monitor");

// Display the queue
document.write("<b>Devices in Queue:</b> " + queue + "<br><br>");

// Access values in FIFO order
document.write("<b>Out:</b> " + queue.shift() + "<br>");
document.write("<b>Out:</b> " + queue.shift() + "<br>");
document.write("<b>Out:</b> " + queue.shift() + "<br>");
document.write("<b>Out:</b> " + queue.shift() + "<br>");

//Question - 14

// Create an empty array
var stack = [];

// Store values one by one (LIFO style)
stack.push("Keyboard");
stack.push("Mouse");
stack.push("Printer");
stack.push("Monitor");

// Display the stack
document.write("<b>Devices in Stack:</b> " + stack + "<br><br>");

// Access values in LIFO order
document.write("<b>Out:</b> " + stack.pop() + "<br>");
document.write("<b>Out:</b> " + stack.pop() + "<br>");
document.write("<b>Out:</b> " + stack.pop() + "<br>");
document.write("<b>Out:</b> " + stack.pop() + "<br>");


//Question - 15

// Store phone manufacturers in an array
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// Begin the select menu
document.write("<select>");

// Loop through the array and create <option> elements
for (var i = 0; i < manufacturers.length; i++) {
    document.write("<option>" + manufacturers[i] + "</option>");
}

// End the select menu
document.write("</select>");







