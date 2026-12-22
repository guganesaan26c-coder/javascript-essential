const list = document.querySelector("#cart-list");

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const message = document.createElement("li");
    message.textContent = "Your cart is empty";
    list.append(message);
    return;
  }

  cart.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item.name + " RM" + item.price;
    if (item.price <= 10) {
      line.classList.add("bargain");
    }
    list.append(line);
  });
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

showCart(cart);