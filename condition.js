// let age = 11
// if (age >18) {

//     if(age < 28){
//     console.log("you can vote")
//     }
// }

// if(age > 18 || age < 28) {
//     console.log("you can vote")
// }
// if(age<18) {
// console.log("you can not vote")
// }
// else{
//     console.log("you can vote")
// }

let greeting;
let time = 30

if (time < 10) {
    greeting = "Good Moring";
}
else if (time < 20) {
    greeting = "Good Day";
} 
else {
    greeting = "Good Eveing";
}
console.log(greeting)

let result;
let marks = 30
if (marks > 40) {
    result = "Pass";
} else {
    result = "Fail";
}

// variable  = condition ? true:statement : false statement

result = marks>40 ? "Pass" : "Fail"

console.log("Here is the result:",result)

//and                        or
// T + T = T                T + T = T  
// T + F = F                T + F = T
// F + T = F                F + T = T
// F + F = F                F + F = F

