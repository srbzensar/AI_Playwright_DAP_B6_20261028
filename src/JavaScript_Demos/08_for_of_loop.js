let marks = [90, 80, 70, 60, 50, 40, 30, 20, 10];

// for(let mark of marks)
// {
//     // console.log(mark);
//     // process.stdout.write(mark + " "); // not working
//     console.log(marks.join(" "));
// }

console.log(...marks);
// -----------------------------------

// challenge: access the records one by one and print message "<name> is <age> years old"
let records = [
    {name: "John", age: 30},
    {name: "Jane", age: 25},
    {name: "Bob", age: 35}
];

for (let record of records) {
    console.log(`${record.name} is ${record.age} years old`);
}
