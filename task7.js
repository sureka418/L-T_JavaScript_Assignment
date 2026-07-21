let students = [
  { name: "Aisha", marks: 85 },
  { name: "Bilal", marks: 45 },
  { name: "Sara", marks: 90 },
  { name: "Omar", marks: 60 }
];

for (let i = 0; i < students.length; i++) {
  if (students[i].marks < 50) {
    console.log(`${students[i].name} is skipped because marks are below 50.`);
    continue;
  }

  console.log(`${students[i].name} has ${students[i].marks} marks.`);

  if (students[i].marks >= 90) {
    console.log("Stopping loop because a student reached 90+ marks.");
    break;
  }
}
