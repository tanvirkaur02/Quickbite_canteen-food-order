
let cart = [];

function addToCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    }
    else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    showCart();

    alert(name + " added to cart!");
}

function showCart() {

    let list = document.getElementById("cartItems");

    list.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        let li = document.createElement("li");

        li.innerText = item.name + " x " +
        item.quantity + " = ₹" +
        (item.price * item.quantity);

        let removeButton = document.createElement("button");

        removeButton.innerText = "Remove";
        removeButton.className = "remove";

        removeButton.onclick = function() {
            removeItem(index);
        };

        li.appendChild(removeButton);

        list.appendChild(li);

        total = total + (item.price * item.quantity);
    });

    document.getElementById("total").innerText = total;

    let time = cart.length * 5;

    document.getElementById("time").innerText =
        time + " minutes";
}

function removeItem(index) {

    cart.splice(index, 1);

    showCart();
}

function searchFood() {

    let search = document.getElementById("search")
    .value.toLowerCase();

    let foods = document.querySelectorAll(".food");

    foods.forEach(function(food) {

        let name = food.innerText.toLowerCase();

        if (name.includes(search)) {
            food.style.display = "block";
        }
        else {
            food.style.display = "none";
        }
    });
}

function placeOrder() {

    let customer = document.getElementById("customer").value;

    let orderType = document.getElementById("orderType").value;

    if (customer === "") {
        alert("Please enter your name!");
        return;
    }

    if (cart.length === 0) {
        alert("Please add food items first!");
        return;
    }

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    let time = cart.length * 5;

    alert(
        "Order Confirmed!\n" +
        "Customer: " + customer +
        "\nOrder Type: " + orderType +
        "\nTotal Bill: ₹" + total +
        "\nEstimated Time: " + time + " minutes"
    );

    cart = [];

    showCart();

    document.getElementById("customer").value = "";
}
