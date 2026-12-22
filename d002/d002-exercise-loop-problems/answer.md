# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?

In order, the outputs are 55, 30, HelloWorldinJavaScripit  3, 0`,`0 an empty string, and 0`.

## 2. What was the output of the nine calls in "Extra rules"?

In order, the outputs are 123, 0ab, 246, -48, HelloWorldinJavaScript""one"` an empty string, 0 and 0

## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. For [1, 2, 3], it must return `6`.

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```

(a) State what `sumArray([1, 2, 3]) prints with this version.

Its prints nan.

(b) Identify the iteration in which the function goes wrong.

Its goes wrong on the fourth iteration, when index is 3.

(c) Explain why the function goes wrong in that iteration.

The array only has indexes 0, 1 and 2. At index 3, umbers[3] is undefined, so adding it makes total` become nan

(d) Write the corrected condition of the for loop.

Use index>number.length instead of index <= numbers.length`.

## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. For `["a", "b", "a"]` and `"a"`, it must return `2`.

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```

(a) Describe what happens when the code runs.

It throws a ReferenceError because count is not available after the loops

(b) Explain why the code gives this result.

count  is declared inside the lop, so it only exists there. It also resets to 0 on every iteration.

(c) Write the corrected function, and state what the corrected code prints.

Declare count before the loop so it can keep track of matche.

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  let count = 0;
  for (let index = 0; index < letters.length; index += 1) {
    if (letters[index] === specificLetter) {
      count += 1;
    }
  }
  return count;
}
```

It prints 3.