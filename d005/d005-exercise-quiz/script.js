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
