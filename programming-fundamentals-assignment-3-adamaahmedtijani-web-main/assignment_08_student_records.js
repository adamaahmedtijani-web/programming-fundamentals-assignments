
const readline = require('readline-sync');

let students = [];

function addStudent() {
  const name = readline.question('Student name: ');
  const id = readline.questionInt('Student ID: ');
  
  const numScores = readline.questionInt('How many scores? ');
  const scores = [];
  
  for (let i = 1; i <= numScores; i++) {
    const score = readline.questionInt(`Enter score ${i}: `);
    scores.push(score);
  }
  
  const student = { name, id, scores };
  students.push(student);
  console.log(`Student "${name}" added successfully.\n`);
}

function displayAllStudents() {
  if (students.length === 0) {
    console.log('No students have been added yet.\n');
    return;
  }
  
  console.log('\nYour Students:');
  console.log('================================================================================');
  
  for (let student of students) {
    const average = (student.scores.reduce((a, b) => a + b, 0) / student.scores.length).toFixed(2);
    const scoresStr = student.scores.join(', ');
    console.log(`Name: ${student.name}`);
    console.log(`ID: ${student.id}`);
    console.log(`Scores: ${scoresStr}`);
    console.log(`Average: ${average}`);
    console.log('--------------------------------------------------------------------------------');
  }
  console.log();
}

function calculateAverageScore() {
  const id = readline.questionInt('Enter student ID: ');
  
  const student = students.find(s => s.id === id);
  
  if (!student) {
    console.log('Error: Student ID not found.\n');
    return;
  }
  
  const average = (student.scores.reduce((a, b) => a + b, 0) / student.scores.length).toFixed(2);
  console.log(`${student.name}'s average score: ${average}\n`);
}

function displayMenu() {
  console.log('================================');
  console.log('  STUDENT RECORD SYSTEM MENU');
  console.log('================================');
  console.log('1. Add student');
  console.log('2. Display all students');
  console.log('3. Calculate average score');
  console.log('4. Quit');
  console.log('================================');
}

function main() {
  console.log('================================================================================');
  console.log('Welcome to the Student Record System');
  console.log('================================================================================\n');
  
  let running = true;
  
  while (running) {
    displayMenu();
    const choice = readline.questionInt('Enter your choice (1-4): ');
    console.log();
    
    if (choice === 1) {
      addStudent();
    } else if (choice === 2) {
      displayAllStudents();
    } else if (choice === 3) {
      calculateAverageScore();
    } else if (choice === 4) {
      console.log('Goodbye!');
      running = false;
    } else {
      console.log('Error: Invalid choice. Please enter a number between 1 and 4.\n');
    }
  }
}

main();
