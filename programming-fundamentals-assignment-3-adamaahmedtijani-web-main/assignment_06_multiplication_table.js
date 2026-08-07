
const readlineSync = require('readline-sync');

function printSingleTable(num) {
  console.log(`\nMultiplication Table for ${num}:`);
  for (let i = 1; i <= 12; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}

function printMultipleTables(n) {
  if (n <= 0) {
    console.log('Error: N must be a positive integer.');
    return;
  }
  
  for (let num = 1; num <= n; num++) {
    console.log(`\nMultiplication Table for ${num}:`);
    for (let i = 1; i <= 12; i++) {
      console.log(`${num} x ${i} = ${num * i}`);
    }
    
    if (num < n) {
      console.log('---');
    }
  }
}

function main() {
  console.log('=== PART A - Single Table ===');
  const num = readlineSync.questionInt('Enter a number: ');
  
  printSingleTable(num);
  
  console.log('\n=== PART B - Bonus: Tables from 1 to N ===');
  const n = readlineSync.questionInt('Enter a number N: ');
  
  printMultipleTables(n);
}

main();