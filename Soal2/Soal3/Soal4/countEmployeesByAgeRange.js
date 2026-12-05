function countEmployeesByAgeRange(employees) {
  let result = {
    "Under 25": 0,
    "25-30": 0,
    "Above 30": 0,
  };

  for (let employee of employees) {
    if (employee.age < 25) {
      result["Under 25"]++;
    } else if (employee.age <= 30) {
      result["25-30"]++;
    } else {
      result["Above 30"]++;
    }
  }

  return result;
}

const employees = [
  { name: "Andi", age: 22 },
  { name: "Budi", age: 25 },
  { name: "Citra", age: 28 },
  { name: "Doni", age: 32 },
  { name: "Eka", age: 24 },
];

console.log(countEmployeesByAgeRange(employees));
