
const readlineSync = require('readline-sync');

function generateFibonacciSequence(n) {
  let sequence = [];
  if (n >= 1) sequence.push(0);
  if (n >= 2) sequence.push(1);
  
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  
  return sequence;
}

function printFirstNTerms(n) {
  if (n <= 0) {
    console.log('Error: N must be a positive integer.');
    return;
  }
  
  const sequence = generateFibonacciSequence(n);
  console.log('Fibonacci sequence: ' + sequence.join(' '));
}

function isFibonacciNumber(num) {
  if (num < 0) {
    return false;
  }
  
  let a = 0, b = 1;
  if (num === a || num === b) {
    return true;
  }
  
  while (b < num) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  
  return b === num;
}

function checkFibonacciNumber(num) {
  if (isFibonacciNumber(num)) {
    console.log(`${num} is a Fibonacci number.`);
  } else {
    console.log(`${num} is NOT a Fibonacci number.`);
  }
}

function main() {
  console.log('=== PART A - Print the First N Terms ===');
  const n = readlineSync.questionInt('How many terms? ');
  
  if (n <= 0) {
    console.log('Error: N must be a positive integer.');
  } else {
    printFirstNTerms(n);
  }
  
  console.log('\n=== PART B - Check if a Number Belongs to the Sequence ===');
  const num = readlineSync.questionInt('Enter a number to check: ');
  
  checkFibonacciNumber(num);
}

main();
