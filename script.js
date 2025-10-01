// Keep a list of students
const students = [];

// Step 1: Add a new student using prompts
function addStudent() {
  const name = prompt("Enter the student's name:");
  const grade = parseInt(prompt("Enter the student's grade:"));
  const className = prompt("Enter the student's class:");

  const student = {
    name: name,
    grade: grade,
    className: className,
    greet: function () {
      return `Hi, I am ${this.name}!`;
    },
  };

  students.push(student);
  alert(`${student.name} added!`);
}

// Step 2: Display students using dot & bracket notation, methods, loops
function displayStudents() {
  if (students.length === 0) {
    alert('No students yet!');
    return;
  }

  let studentList = 'List of students:\n';

  // for...of loop
  for (const student of students) {
    studentList += `${student.name} (class ${student.className}) : ${student['grade']}\n`; // bracket + dot mix
  }

  // greet method demo
  studentList += '\nGreetings:\n';
  for (const student of students) {
    studentList += student.greet() + '\n';
  }

  // for...in loop (show details of first student only)
  studentList += "\nFirst student's details:\n";
  for (const key in students[0]) {
    if (typeof students[0][key] !== 'function') {
      studentList += `${key} : ${students[0][key]}\n`;
    }
  }

  // Spread syntax: merge extra info
  const obj1 = { school: 'Greenwood High' };
  const obj2 = { year: 2025 };
  const combined = { ...obj1, ...obj2 };

  studentList += `\nEnrolled in ${combined.school}, Year ${combined.year}`;

  alert(studentList);
}
