function groupByDepartment(employees) {
  let result = {};

  for (let employee of employees) {
    if (!result[employee.department]) {
      result[employee.department] = [];
    }

    result[employee.department].push(employee.name);
  }

  return result;
}

const employees = [
  { name: "Andi", age: 25, department: "IT" },
  { name: "Budi", age: 30, department: "HR" },
  { name: "Citra", age: 28, department: "IT" },
];

console.log(groupByDepartment(employees));
