// // ... this is the spread operator: separates out the elements from array

const team1 = ["Sachin", "Dravid"];
const team2 = ["Kohli", "Dhoni"];

// const team = [team1, team2]; // it will give me 2 inner arrays
const team = [...team1, ...team2];

console.log(team);
console.log(team[0]);

// ---------------------------------------

// Challenge: Predict the output before executing:

const user = {
    username: "Admin"
};

const loginData = {
    ...user,
    password: "admin123"
};

console.log(loginData);

// -----------------------------
// spread operator with objects
const baseUser = {
    role: "Admin",
    manager: true
};

const validUser = {
    ...baseUser,
    username: "Admin",
    password: "admin123"
};

console.log(validUser);