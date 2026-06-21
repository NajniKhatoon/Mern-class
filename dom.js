// const heading = document.getElementById("myh1")
// heading.style.color = "red"

// console.log(heading)

// const paragraphs = document.getElementsByTagName("p")
// // paragraphs = [p , p]
// paragraphs[0].style.backgroundColor= "red"

// const fruits = ["apple", "kiwi", "watermelon", "mango"]

// for(let i=0 ; i<=fruits.length; i++){

//     console.log(fruits[i])
// }

// const abc = document.getElementsByClassName("hello")

// for (let i = 0; i<abc.length; i++) {
// abc[i].style.backgroundColor = "blue"
// }

// const para2 =document.querySelector('.p2')

// para2.style.backgroundColor="coral"

// const para =document.querySelectorAll('.p2')

// para[1].style.fontSize = "44px"

const container = document.
querySelector
(".container");
container.style.display = "flex";
container.style.margin = "20px 50px";
container.style.gap = "10px";

const box1 = document.getElementById("box-4");
const box2 = document.getElementById("box-2");

// document.getElementById("box-2").addEventListener('click',()=>{
//         box2.innerText = "i was clicked"

// })

box2.addEventListener("click", () => {
  box2.innerText = "i was clicked";
});

function myFunction() {
  console.log("box 1 was clicked");
  box2.innerText = "i was clicked";
}


//new

const message = document.getElementById("message");
const input = document.getElementById("input");
function myKeyboardFunction(event) {
  input.style.backgroundColor = "red";
  message.innerHTML = '<h1 style="color: red;">${event.target.value}</h1>';
}

let count = 0;

const countmessage = document.getElementById("count");

//event handler from html
const decrease = () => {
  count--;
  countmessage.innerText = count;
  console.log(" the count is${count}");
};

//event listener
const increase = document.getElementById("increase");
increase.addEventListener("click", () => {
  count++;
  countmessage.innerText = count;
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  countmessage.innerText = count;
});