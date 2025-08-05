//Take three angles a, b, and c as input.
//Check the type of triangle based on the angles:

//If all angles add up to 180 and none of them is greater than 90 → print "Acute Triangle"

//If one angle is exactly 90 → print "Right Angle Triangle"

//If one angle is greater than 90 → print "Obtuse Triangle"

//If the sum of the angles is not 180 → print "Invalid Triangle"

// let a = 60
// let b = 60
// let c = 60

// if (a + b + c === 180){
//     if (a < 90 && b < 90 && c < 90){
//         console.log("Acute Triangle")
//     } else if (a === 90 || b === 90 || c === 90){
//         console.log("Right Angle Triangle")
//     } else {
//         console.log("Obtuse Triangle")
//     }
// } else {
//     console.log("Invalid Triangle")
// }

// let a = 90
// let b = 45
// let c = 45

// if (a + b + c === 180){
//     if (a < 90 && b < 90 && c < 90){
//         console.log("Acute Triangle")
//     } else if (a === 90 || b === 90 || c === 90){
//         console.log("Right Angle Triangle")
//     } else {
//         console.log("Obtuse Triangle")
//     }
// } else {
//     console.log("Invalid Triangle")
// }

let a = 120
let b = 30
let c = 30

if (a + b + c === 180){
    if (a < 90 && b < 90 && c < 90){
        console.log("Acute Triangle")
    } else if (a === 90 || b === 90 || c === 90){
        console.log("Right Angle Triangle")
    } else {
        console.log("Obtuse Triangle")
    }
} else {
    console.log("Invalid Triangle")
}