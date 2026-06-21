console.log("hello")

let name = "hello" //glabal scope

{
    let x = "najni" //blocks scope 
}
for(let i = 0; i < 5; i++){ //blocks scope

}

//nested function
const sumOfSquares = (a,b)=> {

    let fruit ="apple" //function scope

    console.log(name)

    const sa = (num1)=>{
        return num1 * num1 + fruit
    }

    // const sb = (num2)=>{
    //     return num2*num2
    // }
    let result = sa(a)+sa(b)
    return result
}
console.log(sumOfSquares(3,4))

//call back function

const sum = (a,b)=> a+b
//console.log(sum(2,3))
const calculator = (x,y,operation)=>{

    return operation(x,y)
    // sum(4,5)
}
console.log(calculator(4,5,function(a,b){
    return a-b
}))

const muptiply = (x,y)=> x*y
const cal = (x,y,operation)=>{
    return operation(x,y)
}
console.log(cal(4,5,function(a,b){
    return a/b
}))
console.log(calculator(4,5,muptiply))

const heading = document.getElementById("myh1")

heading.style.color = "red"
heading.style.backgroundColor = "black"

console.log(heading)

const paragraph = document.getElementById("myp")

paragraph.style.color = "purple"
paragraph.style.backgroundColor = "pink"
paragraph.style.fontWeight = "700px"
paragraph.style.fontSize = "500px"
paragraph.style.borderRadius = "20px"

console.log(paragraph)
alert("This is alert")
