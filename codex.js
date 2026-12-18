// A small example of variables
let a = 10;
let b = 20;
let c = a + b;
console.log(c);

// A simple function
function sayHello() {
    console.log("Hello, World!");
}

// Check the form when the Send Message button is clicked
function sendformData(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Clear old error messages
    document.getElementById("name-error").innerText = "";
    document.getElementById("email-error").innerText = "";
    document.getElementById("message-error").innerText = "";
    document.getElementById("formmsg").innerText = "";

    // Check each input
    if (name === "") {
        document.getElementById("name-error").innerText = "Please enter your name.";
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("email-error").innerText = "Please enter a valid email address.";
    }

    if (message === "") {
        document.getElementById("message-error").innerText = "Please enter a message.";
    }

    // Show a success message only when all inputs are valid
    if (name !== "" && email.includes("@") && email.includes(".") && message !== "") {
        document.getElementById("formmsg").innerText = "Thank you! Your form is complete.";
    }
}

// Change the page background to a random color
function changeBackgroundColor() {
    let colors = ["#202127", "#29233b", "#18332d", "#35251d", "#252b3a"];
    let random = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[random];
    console.log("Background color changed to: " + colors[random]);
}
