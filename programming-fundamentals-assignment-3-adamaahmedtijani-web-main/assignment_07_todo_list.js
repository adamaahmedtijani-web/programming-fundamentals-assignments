
const readline = require('readline-sync');

let tasks = [];

function addTask() {
  const taskDescription = readline.question('Enter task: ');
  tasks.push(taskDescription);
  console.log(`Task added: "${taskDescription}"`);
}

function viewTasks() {
  if (tasks.length === 0) {
    console.log('No tasks yet!');
    return;
  }
  
  console.log('\nYour Tasks:');
  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
  }
  console.log();
}

function deleteTask() {
  if (tasks.length === 0) {
    console.log('No tasks to delete!');
    return;
  }
  
  viewTasks();
  
  const taskNumber = readline.questionInt('Enter task number to delete: ');
  
  if (taskNumber < 1 || taskNumber > tasks.length) {
    console.log('Error: Invalid task number.');
    return;
  }
  
  const removedTask = tasks[taskNumber - 1];
  tasks.splice(taskNumber - 1, 1);
  console.log(`Task "${removedTask}" has been removed.`);
}

function displayMenu() {
  console.log('========================');
  console.log('    TO-DO LIST MENU');
  console.log('========================');
  console.log('1. Add task');
  console.log('2. View tasks');
  console.log('3. Delete task');
  console.log('4. Quit');
  console.log('========================');
}

function main() {
  console.log('================================================================================');
  console.log('Welcome to the To-Do List Manager');
  console.log('================================================================================\n');
  
  let running = true;
  
  while (running) {
    displayMenu();
    const choice = readline.questionInt('Enter your choice (1-4): ');
    
    if (choice === 1) {
      addTask();
    } else if (choice === 2) {
      viewTasks();
    } else if (choice === 3) {
      deleteTask();
    } else if (choice === 4) {
      console.log('Goodbye!');
      running = false;
    } else {
      console.log('Error: Invalid choice. Please enter a number between 1 and 4.');
    }
    
    console.log();
  }
}

main();
