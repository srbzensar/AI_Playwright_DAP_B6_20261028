
const employee = {
    name: "Rahul",
    department: "QA"
};

// without destructuing 

// const employeeName = employee.name;
// console.log(employeeName);

// --------------------------------------

// with destructuring

// const { name } = employee;
// console.log(name)

// const { name, department } = employee;
// console.log(name, department);

// const { name, department, city } = employee;
// console.log(name, department, city);

// let age;
// console.log(age);

// -------------------------
function display( { department } )  // { department } = employee
{
    console.log(department)
}

display(employee);
// -----------------------------

// function cube(a)   // a = 45
// {
//     return a*a*a;
// }
// cube(45);


