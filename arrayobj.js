const user={
    name: "najni",
    address: "bafal",
    isLoggedIn: true,
    classes: ["mern", "data science", "flutter"]
}

console.log(user.classes[1])

const num = [1,2,3,4,5,6,7]

// num.forEach((number) => console.log(number))
const result = num.forEach((number,index)=>{
    return number+10
})

console.log(result)

num.forEach((number)=>{
    return console.log(number*2)
})

const result2 = num.map((item,index)=>{
    return item+2
})
console.log(result2)

const nums = [1,2,3,4,5,6,7,8,9,10]
const result3 = nums.map((item,index)=>{
    return item*5
})
console.log(result3)

const result4 = nums.filter((item,index)=>{
    return item%2 == 0
})
console.log(result4,"filter multiply of 2")

const result5 = nums.filter((item,index)=>{
    return item>3
})
console.log(result5,"filter greater then 3")

const users = [
  {
    name: "John Doe",
    address: "123 Main St, New York",
    age: 25
  },
  {
    name: "Jane Smith",
    address: "456 Oak Ave, Los Angeles",
    age: 30
  },
  {
    name: "Michael Johnson",
    address: "789 Pine Rd, Chicago",
    age: 28
  },
  {
    name: "Emily Davis",
    address: "321 Maple Dr, Houston",
    age: 22
  },
  {
    name: "David Wilson",
    address: "654 Cedar Ln, Miami",
    age: 35
  }
];
const names = users.map((item,index)=>{
    return item.name
})

console.log(names)
const ages = users.filter((item,index)=>{
    return item.age>25
})
console.log(ages)

const namess = users.filter((item,index)=>item.age>25).map((item,index)=>item.name)
console.log(namess)

// const silces = users.filter((item,index)=>)



