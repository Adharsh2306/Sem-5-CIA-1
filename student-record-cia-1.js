// Task 1: Welcome Message
console.log("Welcome to the Student Record System");

// Task 2: Declare and Update Variables
let systemName = "Student Record System";
let totalStudents = 4;
console.log(systemName);
console.log(totalStudents);

// Task 3: Identify Datatypes
let studentAge = 20;          // Number
let studentName = "Arun";     // String
let isPassed = true;          // Boolean

console.log(typeof studentAge);
console.log(typeof studentName);
console.log(typeof isPassed);

// Task 4: Calculate Average Marks
let marks1 = 78, marks2 = 85, marks3 = 91;
let average = (marks1 + marks2 + marks3) / 3;
console.log("Average Marks:", average);

// Task 5: Classify a Record (if-else)
let studentMarks = 42;
if (studentMarks >= 40) {
  console.log("Result: Pass");
} else {
  console.log("Result: Fail");
}

// Task 6: Iterate Over Records
let students = [
  { name: "Arun", marks: 78 },
  { name: "Priya", marks: 92 },
  { name: "Kiran", marks: 55 },
  { name: "Divya", marks: 63 }
];

for (let i = 0; i < students.length; i++) {
  console.log(`Name: ${students[i].name}, Marks: ${students[i].marks}`);
}

// Task 7: Skip or Stop Early (break/continue)
for (let i = 0; i < students.length; i++) {
  if (students[i].marks < 60) {
    continue; // skip students below 60 marks
  }
  console.log(`${students[i].name} qualifies with ${students[i].marks} marks`);
}

// Task 8: Add & Find
students.push({ name: "Rahul", marks: 88 });

let topStudent = students[0];
for (let i = 1; i < students.length; i++) {
  if (students[i].marks > topStudent.marks) {
    topStudent = students[i];
  }
}
console.log("Highest Scorer:", topStudent.name, topStudent.marks);

// Task 9: Remove & Sort
students.shift(); // removes Arun (first entry)

students.sort((a, b) => a.marks - b.marks); // ascending by marks
console.log(students);

// Task 10: Create and Print an Object
let student = {
  name: "Meera",
  rollNumber: "21CS045",
  age: 20,
  marks: 87,
  department: "Computer Science"
};

console.log(student.name);
console.log(student.rollNumber);
console.log(student.age);
console.log(student.marks);
console.log(student.department);
