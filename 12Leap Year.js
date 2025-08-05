// Take a year as input.
//Check if the year is a leap year or not:

//A year is a leap year if:

//It is divisible by 4

//If it is divisible by 100, it must also be divisible by 400

// let year = 2024

// if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)){
//     console.log("Leap Year")
// } else {
//     console.log("Not a Leap Year")
// }

let year = 2018

if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)){
    console.log("Leap Year")
} else {
    console.log("Not a Leap Year")
}