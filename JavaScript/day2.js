// Day 2: Variables and Data Types  
// Activity 2: Simple Calculator
// This script performs basic arithmetic operations based on user input from an HTML form.      
function calculate() {
    // Get values from the form
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operation = document.getElementById('operation').value;
    let result; 
    // Perform the selected operation
    switch (operation) {
        case 'add': 
            result = num1 + num2;
            break;
        case 'subtract': 
            result = num1 - num2;
            break;  
        case 'multiply': 
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 !== 0) {
                result = num1 / num2;
            } else {
                result = 'Error: Division by zero';
            }
            break;
        default:
            result = 'Invalid operation';
    }
}