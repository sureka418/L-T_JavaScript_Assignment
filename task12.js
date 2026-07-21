const getPassStatus = (name, marks) => {
  if (marks >= 50) {
    return `${name} passed with ${marks} marks.`;
  } else {
    return `${name} failed with ${marks} marks.`;
  }
};

console.log(getPassStatus("Sara", 88));
console.log(getPassStatus("Omar", 37));
