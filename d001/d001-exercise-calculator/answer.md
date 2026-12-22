# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?

15
5
50
2

## 2. What was the output of the five calls in "Extra rules"?

7.5
5
cannot divide by zero
unknown operation
unknown operation

## 3. A classmate checks for zero first.

```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (secondNumber === 0) {
    return null;
  }
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    return firstNumber / secondNumber;
  }
  return null;
}
```

(a) State what basicCalculator(10, 0, "add")` returns.

It returns null.

(b) State whether the result is right.

Adding zero is confirmed, so the result should be 10.

(c) Write the corrected function, with the check for zero in the right place.

Check for zero only when the operation is division:

```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    if (secondNumber === 0) {
      return null;
    }
    return firstNumber / secondNumber;
  }
  return null;
}
```