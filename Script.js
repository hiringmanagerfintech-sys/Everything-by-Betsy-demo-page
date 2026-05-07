// INTRO REMOVE

setTimeout(() => {

const intro = document.querySelector(".intro");

if(intro){
intro.style.display = "none";
}

},5000);


// CART SYSTEM

let cart = JSON.parse(localStorage.getItem("betsyCart")) || [];

const cartCount = document.getElementById("cart-count");

if(cartCount){
cartCount.innerText = cart.length;
}

const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(button => {

button.addEventListener("click", () => {

const productCard = button.closest(".product-card");

const name = productCard.querySelector("h3").innerText;

const price = productCard.querySelector("p").innerText;

const image = productCard.querySelector("img").src;

const product = {
name,
price,
image
};

cart.push(product);

localStorage.setItem("betsyCart", JSON.stringify(cart));

if(cartCount){
cartCount.innerText = cart.length;
}

button.innerText = "Added ✓";

button.style.background = "#ff2d95";

setTimeout(() => {

button.innerText = "Add To Cart";

button.style.background = "#111";

},1500);

});

});


// DISPLAY CART ITEMS

const cartItems = document.getElementById("cart-items");

if(cartItems){

cart.forEach(item => {

cartItems.innerHTML += `

<div class="product-card">

<div class="product-image">

<img src="${item.image}">

</div>

<div class="product-info">

<h3>${item.name}</h3>

<p>${item.price}</p>

<button class="add-cart">
Added To Cart
</button>

</div>

</div>

`;

});

}


// SEARCH FUNCTION

const searchInput = document.querySelector(".search-box input");

if(searchInput){

searchInput.addEventListener("keyup", () => {

let filter = searchInput.value.toLowerCase();

let products = document.querySelectorAll(".product-card");

products.forEach(product => {

let productName = product
.querySelector("h3")
.innerText
.toLowerCase();

if(productName.includes(filter)){

product.style.display = "block";

}

else{

product.style.display = "none";

}

});

});

}