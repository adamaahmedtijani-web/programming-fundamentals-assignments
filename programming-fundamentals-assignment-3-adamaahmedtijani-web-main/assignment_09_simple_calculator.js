
const readline = require('readline-sync');

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    console.log('Error: Cannot divide by zero.');
    return null;
  }
  return a / b;
}

function modulus(a, b) {
  if (b === 0) {
    console.log('Error: Cannot divide by zero.');
    return null;
  }
  return a % b;
}

function exponentiation(a, b) {
  return Math.pow(a, b);
}

function displayMenu() {
  console.log('============================');
  console.log('    SIMPLE CALCULATOR');
  console.log('============================');
  console.log('1. Addition');
  console.log('2. Subtraction');
  console.log('3. Multiplication');
  console.log('4. Division');
  console.log('5. Modulus');
  console.log('6. Exponentiation');
  console.log('7. Quit');
  console.log('============================');
}

function main() {
  console.log('================================================================================');
  console.log('Welcome to the Simple Calculator');
  console.log('================================================================================\n');
  
  let running = true;
  
  while (running) {
    displayMenu();
    const choice = readline.questionInt('Select an operation (1-7): ');
    
    if (choice === 7) {
      console.log('Goodbye!');
      running = false;
    } else if (choice >= 1 && choice <= 6) {
      const num1 = readline.questionInt('Enter first number : ');
      const num2 = readline.questionInt('Enter second number: ');
      
      let result;
      let operator;
      
      if (choice === 1) {
        result = add(num1, num2);
        operator = '+';
      } else if (choice === 2) {
        result = subtract(num1, num2);
        operator = '-';
      } else if (choice === 3) {
        result = multiply(num1, num2);
        operator = '*';
      } else if (choice === 4) {
        result = divide(num1, num2);
        operator = '/';
      } else if (choice === 5) {
        result = modulus(num1, num2);
        operator = '%';
      } else if (choice === 6) {
        result = exponentiation(num1, num2);
        operator = '**';
      }
      
      if (result !== null) {
        console.log(`Result: ${num1} ${operator} ${num2} = ${result.toFixed(2)}`);
      }
      console.log();
    } else {
      console.log('Error: Invalid choice. Please enter a number between 1 and 7.\n');
    }
  }
}

main();
