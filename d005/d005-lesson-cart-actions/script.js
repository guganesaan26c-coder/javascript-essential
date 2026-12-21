const list = document.querySelector("#cart-list");
const message = document.querySelector("#message");
const checkoutButton = document.querySelector("#checkout");
const undoButton = document.querySelector("#undo");
const nameInput = document.querySelector("#item-name");
const priceInput = document.querySelector("#item-price");
const addButton = document.querySelector("#add-item");

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

let lastRemoved = null;

function showCart(cart) {
  list.replaceChildren();

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty";
    list.append(empty);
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
cart.forEach(function (item, index) {
  const line = document.createElement("li");
  line.textContent = item.name + " RM" + item.price + " ";
  if (item.price <= 10) {
    line.classList.add("bargain");
  }

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.setAttribute("type", "button");
  removeButton.addEventListener("click", function () {
    cart.splice(index, 1);
    showCart(cart);
    message.textContent = item.name + " removed.";
  });
  line.append(removeButton);

  list.append(line);
});

function showCheckoutMessage() {
  message.textContent = "Checkout opens next week.";
}

checkoutButton.addEventListener("click", showCheckoutMessage);

addButton.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const priceText = priceInput.value.trim();
  const price = Number(priceText);

  if (name === "" || priceText === "" || Number.isNaN(price)) {
    message.textContent = "Enter a name and a price.";
    return;
  }
const inCart = cart.some(function (item) {
  return item.name === name;
});
if (inCart) {
  message.textContent = name + " is already in your cart.";
  return;
}
  cart.push({ name: name, price: price });
  showCart(cart);
  message.textContent = name + " added.";
  nameInput.value = "";
  priceInput.value = "";
});

addButton.addEventListener("click", addItem);

priceInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

checkoutButton.addEventListener("click", showCheckoutMessage);

undoButton.addEventListener("click", function () {
  if (lastRemoved === null) {
    message.textContent = "Nothing to undo.";
    return;
  }

  cart.splice(lastRemoved.index, 0, lastRemoved.item);
  showCart(cart);
  message.textContent = lastRemoved.item.name + " is back.";
  lastRemoved = null;
});

showCart(cart);