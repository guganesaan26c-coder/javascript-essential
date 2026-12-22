const submitButton = document.querySelector("#submit-answer");
const result = document.querySelector("#result");
let tries = 0;
let quizOver = false;

function checkAnswer(selectedValue) {
  if (selectedValue === "D") {
    return "Correct!";
  }
  return "Incorrect.";
}

submitButton.addEventListener("click", function () {
  if (quizOver) {
    result.textContent = "The quiz is over.";
    return;
  }

  const chosen = document.querySelector('input[name="answer"]:checked');

  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }

  tries += 1;
  const answer = checkAnswer(chosen.value);
  result.textContent = answer + " Tries: " + tries;

  if (answer === "Correct!") {
    quizOver = true;
  }
});
