/* question:1------
 If a variable x is greater than 10, return true, otherwise false. */

let x = 20;
if (x>10) {
    console.log(true);

} else {
    console.log(false);

}

// using function
// here i am using default parameter
const num = (x=20) => {
    if (x>10) {
        return(true);

    } else {
        return(false);

    }
}
console.log(num());

// not using default parameter

function num1(x) {
    if (x>10) {
        return true
    } else {
        return false
    }

}
console.log(num1(10));

/* question 2 -------
Check whether two variables a and b are equal. */
const A = true;
const B = false;
if (A == B) {
    console.log(true);


} else {
    console.log(false);

}
// check value & data type
if (A===B) {
    console.log(true);

} else {
    console.log(false);

}
// using function
function Equal(A,B) {
    if (A==B) {
        return true;
    } else {
        return false
    }
}
console.log(Equal(false,true));
// using array function
// '' it is falsy value one the other hand ' ' it is truthy value
const EqualOrNotEqual = (A, B) => {
    if (A===B) {
        return true;
    } else {
        console.log(false);

    }

}
const result = EqualOrNotEqual('', ' ')
/* question-3---- Check whether a number is positive by returning a Boolean. */
let positive = 0;
if (positive >0 && positive !=0 ) {
    console.log("it is a positive number",true);

} else {
    console.log("it is not a positive number",false);

}
// using function
function Positive(x) {
    if (x > 0 && x != 0) {
        return true

    } else {
        return false


    }
}
console.log(Positive(-200));
// using array function
const positiveNumber = (x) => {
    if (x > 0 && x != 0) {
        return true

    } else {
        return false


    }

}
console.log(positiveNumber(0));

/*
question:5-----
Check if a string starts with "hello". */
const Str = "hello i am shariful alam";
if ( Str.startsWith("hello")) {
    console.log(true);

} else {
    console.log(false);

}

function Str1(text) {
    if (text.indexOf("shariful")===0) {
        return true;
    } else {
        return false;
    }
}
console.log(Str1("shariful are you happy"));

// if you find start and end without any string

const result1 = (data) => {
    if (data.includes('a')) {
        return true

    } else {
        return false
    }
}
console.log(result1('he is a good programmer'));


function findEndStr(str) {
    if (str.endsWith('boy')) {
        return true;

    } else {
        return false
    }
}
console.log(findEndStr('he is a good boy'));

/* question 6
Show in Boolean form whether a number is between 5 and 15. */

let num2 = 12;
if (num2 > 5 && num2 < 15) {
    console.log(true);


} else {
    console.log(false);

}
/* A Boolean variable isRaining = false; if false then print "Take sunglasses", otherwise "Take umbrella". */
const isRaining = false;
if (!isRaining) {
    console.log('Take sunglasses');
} else {
    console.log('Take umbrella');

}
/* question 7
 Check if a string is longer than 5. */

const str3 = 'brain station';
if (str3.length > 5) {
    console.log(true);


} else {
    console.log(false);

}
/* Check if an array is empty in Boolean form. */
const arr = [];
if (arr.length == 0) {
    console.log(true);


} else {
    console.log(false);

}
/* If a variable age is 18 or older, return true. */
const age = 18;
if (age>=18) {
    console.log(true);

} else {
    console.log(false);

}