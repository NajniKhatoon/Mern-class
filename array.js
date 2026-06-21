const fruits = ["apple", "watermelon","mango","kiwi"]
// console.log(fruits)
// console.log(fruits.length)
console.log(fruits.toString())

// fruits.push("grape")
// fruits.pop()
// fruits.unshift("grape")
// fruits.shift()
console.log(fruits.slice(0,2))
// console.log(fruits[2])
// console.log(fruits.indexOf("kiwi"))

let firstName = "Najni"
let lastName = "Khatoon"

let fullName = firstName + " " + lastName
let anotherName = "Shyam" + " " + "Bahadur"

console.log(fullName)
console.log(anotherName)

const user ={
    key: "vaule",
    name : "najni",
    address : "bafal",
    age : 18
}
console.log(user.age)

if(user.age >= 18){
    console.log("You can vote")
}
else{
    console.log("You can not vote")
}