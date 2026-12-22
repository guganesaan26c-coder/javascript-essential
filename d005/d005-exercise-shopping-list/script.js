const itemInput = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const clearButton = document.querySelector("#clear-list");
const message = document.querySelector("#message");
const shoppingList = document.querySelector("#shopping-list");

const items = [];

function renderItems() {
  shoppingList.replaceChildren();

  items.forEach(function (item, index) {
    const line = document.createElement("li");
    line.textContent = item + " ";

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.type = "button";
    removeButton.addEventListener("click", function () {
      items.splice(index, 1);
      renderItems();
      message.textContent = item + " removed.";
    });

    line.append(removeButton);
    shoppingList.append(line);
  });
}

function addItem() {
  const item = itemInput.value.trim();

  if (item === "") {
    message.textContent = "Enter an item.";
    return;
  }

  const alreadyAdded = items.some(function (existingItem) {
    return existingItem.toLowerCase() === item.toLowerCase();
  });

  if (alreadyAdded) {
    message.textContent = item + " is already on the list.";
    return;
  }

  items.push(item);
  renderItems();
  itemInput.value = "";
  message.textContent = item + " added.";
}

addButton.addEventListener("click", addItem);

itemInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

clearButton.addEventListener("click", function () {
  items.splice(0, items.length);
  renderItems();
  message.textContent = "List cleared.";
});