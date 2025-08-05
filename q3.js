//take a two digit number and find its last digit
let n = 67

let lastDigit = n%10 // 7

// n = f*10+l
// f = (n-l)/10

let firstDigit = (n-lastDigit)/10

// console.log(lastDigit,firstDigit)
//console.log(`${lastDigit}${firstDigit}`)

console.log(lastDigit*10+firstDigit)