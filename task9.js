let students = [
  { name: "Aisha", marks: 85 },
  { name: "Bilal", marks: 45 },
  { name: "Sara", marks: 90 },
  { name: "Omar", marks: 60 }
];

students.pop();

students.sort((a, b) => a.marks - b.marks);

console.log("Remaining students:", students);
