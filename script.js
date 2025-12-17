let cart = 0;


function addToCart() {
cart++;
document.getElementById("cartCount").innerText = cart;
}


function validateForm() {
let email = document.getElementById("email").value;
if (!email.includes("@")) {
alert("Please enter a valid email address");
return false;
}
alert("Message sent successfully!");
return true;
}


function toggleTheme() {
document.body.classList.toggle("dark");
}


let greeting = "Good Evening";
let hour = new Date().getHours();
if (hour < 12) greeting = "Good Morning";
else if (hour < 18) greeting = "Good Afternoon";


document.getElementById("greeting").innerText = greeting + " – " + new Date().toDateString();