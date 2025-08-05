// Take a number (1–12) as input and print how many days are in that month.
//(Assume non-leap year. For example, February has 28 days.)


// const month = "11"
// const M = parseInt(month)  // string ko number me convert kiya

// if([1, 3, 5, 7, 8, 10, 12].includes(M)) {  
//     console.log(31)
// } else if(M === 2){
//     console.log(28)
// } else if(4, 6, 9, 11){
//     console.log(30)
// }  else {
//     console.log("Invalide month")
// }

const month = "24"

const M = parseInt(month)

if([1, 3, 5, 7, 8, 10, 12].includes(M)){
    console.log(31)
} else if(M === 2){
    console.log(28)
}  else if ([4, 6, 9, 11].includes(M)) {
    console.log(30)
} else{
    console.log("Invalide month")
}
 