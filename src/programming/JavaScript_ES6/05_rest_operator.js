// function totalMarks(marks)
// {
//     console.log(marks);
// }

// totalMarks(78, 89, 95);

// --------------------------------

// function totalMarks(firstValue, ...marks)
// {
//     console.log(firstValue, marks);
// }

// totalMarks(78, 89, 95);

// ---------------------------

function totalMarks(...marks)
{
    console.log(marks);
}

totalMarks(78, 89, 95, 150);

// ------------------------------------
// challenge: what is the following program about?

function total(...numbers)
{
    let sum = 0;

    for(const num of numbers)
    {
        sum += num;
    }

    return sum;
}

console.log(total(10,20,30,50));