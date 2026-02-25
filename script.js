// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const count = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".add-btn");

// show cart count on load
count.innerText = cart.length;

// add click event
buttons.forEach(button => {
    button.addEventListener("click", () => {

        const productName = button.getAttribute("data-name");

        cart.push(productName);

        localStorage.setItem("cart", JSON.stringify(cart));

        count.innerText = cart.length;
    });
});