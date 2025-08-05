let n = 24
// when I divide any number by 10, we get reminder as last digit

last_Digit = n%10 // 4
//first_digit = parseInt(n/10) // 2.4 => 2

// 624 => 6*100+2*10+4

// n = f*10+last_digit

// n-last_digit =f*10
// f = (n-last_digit)/10

firstDgit = (n-lastDigit)/10

console.log(lastDigit*10+firstDigit)


let n = 324
let lastDigit = n%10 // 4

let first2Digit = parseInt(n/100)//3

firstDigit =(n-lastDigit)/10

console.log(lastDigit*10+firstDigit)
