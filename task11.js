function getPassStatus(name, marks) {
  if (marks >= 50) {
    return `${name} passed with ${marks} marks.`;
  } else {
    return `${name} failed with ${marks} marks.`;
  }
}

console.log(getPassStatus("Aisha", 78));
console.log(getPassStatus("Bilal", 42));
