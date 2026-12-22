# Array operations: my answers

## 1. Complete the table for each method of the required sequence, before the extra rules.

| Method | Changes favoriteFoods? | Returns | Array after |
| --- | --- | --- | --- |
| push("laksa")` | Yes | New length: `6` | `["pizza", "sushi", "nasi lemak", "roti canai", "ice cream", "laksa"]`
| pop()` | Yes | Removed item: laksa"` | pizza", "sushi", "nasi lemak", "roti canai", "ice cream"]` |
| shift()` | Yes | Removed item: pizza"` | ushi", "nasi lemak", "roti canai", "ice cream"]` |
| unshift("cendol")` | Yes | New length: 5` | cendol", "sushi", "nasi lemak", "roti canai", "ice cream"]` |
| splice(1, 1)` | Yes | Removed array:  sushi"]` | [cendol", "nasi lemak", "roti canai", "ice cream"]` |
| slice(0, 3)` | No | New array: cendol", "nasi lemak", "roti canai"]` |cendol", "nasi lemak", "roti canai", "ice cream"]` |

## 2. What was the output of the lines in "Extra rules"?

The provided script.js has no “Extra rules” calls, so their output isn’t shown.

## 3. A classmate wants the first two foods in a new array, and wants to keep foods as it is.

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```

(a) State the two lines of output.

```text
["pizza", "sushi"]
["laksa", "cendol"]
```

(b) Explain what went wrong.

splice removes the first two foods from foods, changing the original array.

(c) Identify the method that the classmate must use.

Use `slice

(d) Write the corrected code with that method, and state what the corrected code prints.

i don't know sir

It prints:

```text
["pizza", "sushi"]
["pizza", "sushi", "laksa", "cendol"]
```

## 4. In this code, the push works, but line 4 does not.

```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```

(a) Describe what happens on each line.

push adds laksa" and the first console.log prints the updated array. Then assigning a new array to food throws a TypeError, so the last console.log()` does not run.
