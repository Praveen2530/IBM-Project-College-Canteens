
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
