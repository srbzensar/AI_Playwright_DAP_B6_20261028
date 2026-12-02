const employee = {};

// console.log(employee.manager); // undefined
// console.log(employee.manager.name); // Runtime Error

// --------------------------

console.log(employee.manager?.name); // optional chaining