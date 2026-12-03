[index.html](https://github.com/user-attachments/files/35832302/index.html)
# IBM-Project-College-Canteens
Here we use html ,javascript and css to make college canteen working model for placing order.

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>College Canteen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>College Canteen</h1>
    <p>Fresh Food, Happy Students!</p>
</header>

<main>
    <h2>Our Food Menu</h2>

    <div class="food-container">

        <div class="food-item">
            <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" alt="Burger">
            <h3>Burger</h3>
            <p>Price: ₹80</p>
            <button onclick="addToCart('Burger', 80)">Add to Cart</button>
        </div>

        <div class="food-item">
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" alt="Pizza">
            <h3>Pizza</h3>
            <p>Price: ₹150</p>
            <button onclick="addToCart('Pizza', 150)">Add to Cart</button>
        </div>

        <div class="food-item">
            <img src="https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400" alt="Sandwich">
            <h3>Sandwich</h3>
            <p>Price: ₹60</p>
            <button onclick="addToCart('Sandwich', 60)">Add to Cart</button>
        </div>

        <div class="food-item">
            <img src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400" alt="Noodles">
            <h3>Noodles</h3>
            <p>Price: ₹100</p>
            <button onclick="addToCart('Noodles', 100)">Add to Cart</button>
        </div>

        <div class="food-item">
            <img src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400" alt="French Fries">
            <h3>French Fries</h3>
            <p>Price: ₹70</p>
            <button onclick="addToCart('French Fries', 70)">Add to Cart</button>
        </div>

    </div>

    <section class="cart">
        <h2>My Shopping Cart</h2>

        <ul id="cart-items">
            <li>Your cart is empty!</li>
        </ul>

        <h3>Total Bill: ₹<span id="total">0</span></h3>

        <button class="clear-btn" onclick="clearCart()">
            Clear Cart
        </button>
    </section>

</main>

<footer>
    <p>© 2026 College Canteen | All Rights Reserved</p>
</footer>

<script src="script.js"></script>

</body>
</html> 










* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #1c1c1c;
    color: #f5e6d3;
}

header {
    background-color: #3e2723;
    color: #ffffff;
    text-align: center;
    padding: 30px;
    border-bottom: 3px solid #a66a3f;
}

header h1 {
    margin-bottom: 10px;
}

main {
    padding: 25px;
}

h2 {
    text-align: center;
    margin-bottom: 25px;
    color: #d7a477;
}

.food-container {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
}

.food-item {
    background-color: #292929;
    width: 220px;
    padding: 15px;
    text-align: center;
    border-radius: 12px;
    border: 1px solid #6d4c41;
    box-shadow: 0 4px 10px rgba(0,0,0,0.4);
    transition: 0.3s;
}

.food-item:hover {
    transform: translateY(-5px);
    border-color: #c18b5a;
}

.food-item img {
    width: 100%;
    height: 140px;
    object-fit: cover;
    border-radius: 8px;
}

.food-item h3 {
    margin: 12px 0;
    color: #d7a477;
}

.food-item p {
    margin-bottom: 12px;
    font-weight: bold;
    color: #ffffff;
}

button {
    background-color: #795548;
    color: white;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    border-radius: 5px;
    transition: 0.3s;
}

button:hover {
    background-color: #a66a3f;
}

.cart {
    background-color: #292929;
    margin: 35px auto;
    padding: 25px;
    max-width: 600px;
    border-radius: 12px;
    border: 1px solid #795548;
    box-shadow: 0 4px 10px rgba(0,0,0,0.4);
}

#cart-items {
    list-style: none;
    margin: 20px 0;
}

#cart-items li {
    padding: 12px;
    border-bottom: 1px solid #5d4037;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

.remove-btn {
    background-color: #8b2525;
}

.remove-btn:hover {
    background-color: #b83232;
}

.clear-btn {
    background-color: #8b2525;
    margin-top: 15px;
}

.clear-btn:hover {
    background-color: #b83232;
}

.cart h3 {
    color: #d7a477;
}

footer {
    background-color: #000000;
    color: #d7a477;
    text-align: center;
    padding: 18px;
    border-top: 2px solid #795548;
}

@media (max-width: 600px) {
    main {
        padding: 15px;
    }

    .food-item {
        width: 100%;
        max-width: 350px;
    }

    .cart {
        padding: 15px;
    }
}


now css code[style.css](https://github.com/user-attachments/files/35832357/style.css)









let cart = [];

function addToCart(name, price) {

    let item = {
        name: name,
        price: price
    };

    cart.push(item);

    displayCart();
}

function displayCart() {

    let cartList = document.getElementById("cart-items");
    let total = document.getElementById("total");

    cartList.innerHTML = "";

    let sum = 0;

    if (cart.length === 0) {
        cartList.innerHTML = "<li>Your cart is empty!</li>";
    }

    for (let i = 0; i < cart.length; i++) {

        sum = sum + cart[i].price;

        let li = document.createElement("li");

        li.innerHTML =
            cart[i].name + " - ₹" + cart[i].price;

        let removeButton = document.createElement("button");

        removeButton.innerHTML = "Remove";
        removeButton.className = "remove-btn";

        removeButton.onclick = function() {
            removeItem(i);
        };

        li.appendChild(removeButton);

        cartList.appendChild(li);
    }

    total.innerHTML = sum;
}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

function clearCart() {

    cart = [];

    displayCart();
}




[script.js](https://github.com/user-attachments/files/35832377/script.js)
