function myFunction(){
    console.log("running from my function ")
}

function myFunction2(){
    console.log("running from my function 2 again")
}

myFunction()    //function calliong
// myFunction2()

function name(myName,myAnotherNmae){
    // console.log(myName)
    console.log("My name is" + " " + myName)
}
name("Najni")
name("apple")

function sum(a,b){
    // console.log(a + b)
    return a+b
}
sum(3,5)

let result = sum(3,5)
console.log(result,"result")

function sub(a,b){
    console.log(a - b)
}
sub(3,4)

function muptiply(a,b){
    console.log(a * b)
}
muptiply(3,4)

function div(a,b){
    console.log(a / b)
}
div(3,4)

function printEvenNumber(){
    for(i = 0; i <= 20; i++){
        if(i % 2 == 0){
            console.log(i)
        }
    }
}
printEvenNumber()


function printEvenOrOddNumber(num){
    if(num % 2 === 0){
        // console.log("This number is even")
        return "even"
    }
    else{
        // console.log("This number is odd")
        return "odd"
    }
}
printEvenOrOddNumber(5)

let number = sum(2,4) - 3
console.log(number)

const anyfunction = function subt(){
    return a-b
}
const subt = (a,b)=>{              //const subt = (a,b)= a-b 
    return a-b
    // a-b
}
console.log(subt(9,4))



