// Interfaces define a contract or structure.

interface LoginData
{
    username:string;
    password:string;
}


// using Interface:
let loginData:LoginData =
{
    username:"Admin",
    password:"admin123",
    // user: 'admin' // property name must match as per the interface
    // password:123, // datatype must match as per the interface
    // city: "Pune" // Object literal may only specify known properties, and 'city' does not exist in type 'LoginData'.
};

console.log(loginData);

