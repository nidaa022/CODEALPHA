let cart = [];
let totalAmount = 0;

function addItem(name, price) {

    let product = {
        name: name,
        price: price
    };

    cart.push(product);
    totalAmount += price;

    showCart();
}

function showCart() {

    let list = document.getElementById("cartList");
    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - ₹" + item.price;
        list.appendChild(li);
    });

    document.getElementById("total").textContent = "Total: ₹" + totalAmount;
}