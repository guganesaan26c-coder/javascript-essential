# Quiz application: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Test | Result |
| --- | --- |
| No answer chosen | The result stays blank (or keeps its previous text), and the browser throws a TypeError because `chosen` is `null` and has no `value`. |
| Earth | Incorrect. |
| Venus | Incorrect. |
| Mercury | Correct! |
| Mars | Incorrect. |
| Earth, then Mercury | First: Incorrect. Then: Correct! |

## 2. What did the result paragraph show after each of the six actions in "Extra rules"?

The six actions from the "Extra rules" instructions are not included in the files available here, so I cannot determine these results yet.

## 3. A classmate's Submit listener is below. It works when an answer is chosen. What happens when the user clicks Submit with no answer chosen? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  const chosen = document.querySelector('input[name="answer"]:checked');
  result.textContent = checkAnswer(chosen.value);
});
```

With no answer selected, `querySelector` returns `null`. Reading `chosen.value` throws a TypeError, so the result is not updated. Check whether `chosen === null` first; if it is, show `Select an answer.` and return before reading `chosen.value`.

## 4. A classmate counts the tries with the code below. The user chooses Earth and clicks Submit, then chooses Venus and clicks Submit. What does the result paragraph show after each click? Why? What do they change?

```js
submitButton.addEventListener("click", function () {
  let tries = 0;
  const chosen = document.querySelector('input[name="answer"]:checked');
  if (chosen === null) {
    result.textContent = "Select an answer.";
    return;
  }
  tries = tries + 1;
  result.textContent = checkAnswer(chosen.value) + " Tries: " + tries;
});
```

After both clicks, the result is `Incorrect. Tries: 1`. `tries` is initialized to `0` each time the click listener runs, so it becomes `1` on every click. Declare `tries` outside the listener so its value persists between clicks. Then the results will be `Incorrect. Tries: 1` and `Incorrect. Tries: 2`.

