// explicitly mentioned the datatype 
// Type Inferencing
import loginData from '../../../testdata/loginData.json';

let age = 30;  // it can understand the datatype based on the value

// age = "thirty";

console.log(age);

// -------------------------------

// // Interface adv example from framework point of view

// export interface LoginData {
//     username: string;
//     password: string;
//     expected: string;
// }

// const user = loginData[0];
// console.log(user.username);

// // const user1: LoginData = loginData[0];
// // console.log(user1.username);

// // console.log(user1.expectedResult);