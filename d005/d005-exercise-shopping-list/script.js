const submitButton = document.querySelector("#submit-answer");
const result = document.querySelector("#result");

function checkAnswer(selectedValue) {
  if (selectedValue === "C") {
    return "Correct!";
  }
  return "Incorrect.";
}

submitButton.addEventListener("click", function () {
  const chosen = document.querySelector('input[name="answer"]:checked');

  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }

  result.textContent = checkAnswer(chosen.value);
});


const itemInput = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const clearButton = document.querySelector("#clear-list");
const message = document.querySelector("#message");
const shoppingList = document.querySelector("#shopping-list");

const items = [];

const numbers = [4, 8, 15];
numbers.splice(0, numbers.length);
console.log(numbers); 