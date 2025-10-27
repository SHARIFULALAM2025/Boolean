// /* If num is divisible by 3 and divisible by 5, then true, otherwise false. */


// let num = 20;
// if (num % 3 == 0 && num % 5 == 0) {
//     console.log(true);


// } else {
//     console.log(false);

// }
// /* Two numbers a and b; return true if both are positive. */
// const num1 = (a , b) => {
//     if(a> 0 && b > 0) {
//         console.log(true);


//     }else {
// console.log(false);

// }

// }
// /* Check a user's age (age) and login status (isLoggedIn) — if age ≥ 18 and logged in then "Access granted". */
// const age = 20;
// const isLoggedIn = true;
// if (age >= 18 && isLoggedIn == true) {
//     console.log('Access granted');


// }
// /* Check if a string contains both "@" and "."(email format checker). */

// const email = (Email) => {
//     if (Email.includes('@') && Email.includes('.')) {
//         return true


//     } else {
//         return false

//     }
// }
// console.log(email("sharifulalam@gmail.com"));
// /* Find the largest of three numbers by checking with Boolean. */
// const largest = (a, b, c) => {
//     if (a>b && a>c) {
//         return true
//     } else {
//         return false
//     }

// }
// console.log(largest(24,54,3));
// /* A variable score; if score >= 50 and score <= 100, then return "Pass", otherwise "Fail". */

// const score = (val) => {
//     if (val>=50 && val<=100) {
//         return 'Pass'
//     } else {
//         return 'fail'
//     }

// }
// console.log(score(22));
// /* A variable light = "green", if it is green then print "Go", if it is yellow then print "Wait", if it is red then print "Stop". */
// const color = (light) => {
//     if (light === 'green') {
//         return 'go';

//     } else if (light === 'yellow') {
//         return 'wait'
//     } else if (light === 'red') {
//         return 'stop'
//     }
// }
// console.log(color('red'));
// /* If a string is empty(length 0) then print "Empty string", otherwise "Not empty". */
// const string = (char) => {
//     if (char.length == 0) {
//         return 'empty string'

//     } else {
//         return 'not empty string'
//     }
// }
// console.log(string(''));
const reg=/^(?=.*\d).{6,}$/
const pass = (password) => {
    if (reg.test(password)) {
        return true

    } else {
        return false
    }
}
console.log(pass('abcde1'));
const obj = {
    name: "asraf",
    age:23,
}
if ('age' in obj) {
    console.log(true);

} else {
    console.log(false);

}