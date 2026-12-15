
let a=10;
let b=20;
let c=a+b;
console.log(c);
function sayHello(){
    console.log("Hello, World!!!") ;
}
function bhanuuu(){
    document.getElementById("backToTop").addEventListener("click", function() {
        document.body.style.background="lightgray";
    });
}


console.log("Hello, " + name + "! Welcome to the website.");

function sendformData(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    console.log(name);
    let email = document.getElementById("email").value;
    console.log(email);
    let message = document.getElementById("message").value;
    console.log(message);
}
function changeBackgroundColor() {
   let colors = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "brown", "gray", "black"]
   let random=Math.floor(Math.random()*colors.length);
   document.body.style.backgroundColor=colors[random];
   console.log("Background color changed to: " + colors[random]);



}

