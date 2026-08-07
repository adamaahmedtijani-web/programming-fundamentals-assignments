
const readlineSync = require('readline-sync');

const readlineSync = require('readline-sync');

function readMatrix(rows, cols) {
  let matrix = [];
  for (let i = 0; i < rows; i++) {
    const line = readlineSync.question(`Enter row ${i + 1}: `);
    const rowData = line.split(' ').map(Number);
    matrix.push(rowData);
  }
  return matrix;
}

function displayMatrix(matrix) {
  for (let i = 0; i < matrix.length; i++) {
    let row = '';
    for (let j = 0; j < matrix[i].length; j++) {
      row += matrix[i][j].toString().padStart(4);
    }
    console.log(row);
  }
}

function transposeMatrix(matrix) {
  let rows = matrix.length;
  let cols = matrix[0].length;
  let transposed = [];
  
  for (let j = 0; j < cols; j++) {
    let newRow = [];
    for (let i = 0; i < rows; i++) {
      newRow.push(matrix[i][j]);
    }
    transposed.push(newRow);
  }
  
  return transposed;
}

function addMatrices(matrix1, matrix2) {
  let rows = matrix1.length;
  let cols = matrix1[0].length;
  let result = [];
  
  for (let i = 0; i < rows; i++) {
    let newRow = [];
    for (let j = 0; j < cols; j++) {
      newRow.push(matrix1[i][j] + matrix2[i][j]);
    }
    result.push(newRow);
  }
  
  return result;
}

function multiplyMatrices(matrix1, matrix2) {
  let rows1 = matrix1.length;
  let cols1 = matrix1[0].length;
  let cols2 = matrix2[0].length;
  let result = [];
  
  for (let i = 0; i < rows1; i++) {
    let newRow = [];
    for (let j = 0; j < cols2; j++) {
      let sum = 0;
      for (let k = 0; k < cols1; k++) {
        sum += matrix1[i][k] * matrix2[k][j];
      }
      newRow.push(sum);
    }
    result.push(newRow);
  }
  
  return result;
}

function main() {
  console.log('=== PART A: Transpose a Matrix ===');
  const rows1 = readlineSync.questionInt('Enter number of rows: ');
  const cols1 = readlineSync.questionInt('Enter number of columns: ');
  
  console.log('Enter matrix:');
  const matrix1 = readMatrix(rows1, cols1);
  
  console.log('\nOriginal Matrix:');
  displayMatrix(matrix1);
  
  const transposed = transposeMatrix(matrix1);
  console.log('\nTransposed Matrix:');
  displayMatrix(transposed);
  
  console.log('\n=== PART B: Add Two Matrices ===');
  const rows2 = readlineSync.questionInt('Enter number of rows: ');
  const cols2 = readlineSync.questionInt('Enter number of columns: ');
  
  console.log('Enter first matrix:');
  const matrixA = readMatrix(rows2, cols2);
  
  console.log('Enter second matrix:');
  const matrixB = readMatrix(rows2, cols2);
  
  console.log('\nMatrix A:');
  displayMatrix(matrixA);
  
  console.log('\nMatrix B:');
  displayMatrix(matrixB);
  
  const sum = addMatrices(matrixA, matrixB);
  console.log('\nSum (A + B):');
  displayMatrix(sum);
  
  console.log('\n=== PART C: Multiply Two Matrices ===');
  const rowsA = readlineSync.questionInt('Enter number of rows for Matrix A: ');
  const colsA = readlineSync.questionInt('Enter number of columns for Matrix A: ');
  
  console.log('Enter Matrix A:');
  const matA = readMatrix(rowsA, colsA);
  
  const rowsB = colsA;
  const colsB = readlineSync.questionInt('Enter number of columns for Matrix B: ');
  
  console.log(`Enter Matrix B (${rowsB} rows, ${colsB} columns):`);
  const matB = readMatrix(rowsB, colsB);
  
  console.log('\nMatrix A:');
  displayMatrix(matA);
  
  console.log('\nMatrix B:');
  displayMatrix(matB);
  
  const product = multiplyMatrices(matA, matB);
  console.log('\nProduct (A x B):');
  displayMatrix(product);
}

main();