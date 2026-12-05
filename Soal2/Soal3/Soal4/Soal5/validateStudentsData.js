function validateStudentsData(students) {
  for (let student of students) {
    if (
      typeof student.name !== "string" ||
      student.name.trim() === "" ||
      typeof student.age !== "number" ||
      student.age <= 0 ||
      typeof student.score !== "number" ||
      student.score < 0 ||
      student.score > 100
    ) {
      return false;
    }
  }

  return true;
}

// Contoh data
const students = [
  { name: "Andi", age: 20, score: 85 },
  { name: "Budi", age: 21, score: 90 },
  { name: "Citra", age: 19, score: 75 },
];

console.log(validateStudentsData(students));
