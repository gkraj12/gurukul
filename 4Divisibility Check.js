//f it is divisible by both 3 and 5, print "Divisible by both".
//If only by 3, print "Only by 3".
//If only by 5, print "Only by 5".
//Else print "Not divisible".

let number = 15

if (number % 3 ===0 && number % 5 === 0){
    console.log("Divisible by both")

} else if(number % 3 === 0){
    console.log("Only by 3")

} else if(number % 5 === 0){
    console.log("Only by 5")
} else {
    console.log("Not divisible")
}