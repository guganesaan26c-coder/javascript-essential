# Color collection methods: my answers

## 1. Complete the table for each task in Part 2: the method that you used, and the output.

| Task | Method | Output |
| --- | --- | --- |
| 1. pink | `find` | `pink` |
| 2. gray | `findIndex` | `4` |
| 3. black | `some` | `true` |
| 4. uppercase | `map` | `["AQUA", "RED", "BLUE", "PINK", "GRAY", "CYAN", "BLACK"]` |
| 5. one string | `join` | `aqua, red, blue` |

## 2. What was the output of the seven calls in "Extra rules"?

pink
pink
not found
not found
[ 'yellow', 'purple', 'orange' ]
[]
[ 'black' ]


## 3. A classmate must remove every size with more than four characters from `sizes`.

```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```

(a) State what the code prints.

(b) Identify the size that is wrong.

(c) Explain why that size is still in the array.

(d) Write two corrected versions of the code, each of which removes every size with more than four characters.

**Answers**

(a) `[ "large", "tiny" ]

(b) large should have been removed.

(c) Removing `small ,shifts ,large into its place, but the loop skips it.

(d) Loop backward:

```js
for (let index = sizes.length - 1; index >= 0; index -= 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}
```

Or only increase the index when an item stays:

```js
let index = 0;
while (index < sizes.length) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  } else {
    index += 1;
  }
}
```


## 4. A classmate wants to print "Black is in the palette" when the palette has the color black.

```js
const palette = ["black", "white"];

const hasBlack = palette.filter(function (color) {
  return color === "black";
});

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}
```

(a) State what the code prints.

(b) Explain this output, using the value that filter returns.

(c) Identify the method that the classmate must use.

(d) Write the corrected code with that method, and state what the corrected code prints.

**Answers

(a) Its prints No black.

(b) filter returns an array, not true, so the comparison fails.

(c) Use the  some, which returns true or false.

(d)

```js
const hasBlack = palette.some(function (color) {
  return color === "black";
});

console.log(hasBlack ? "Black is in the palette" : "No black");

It prints Black is in the palette.