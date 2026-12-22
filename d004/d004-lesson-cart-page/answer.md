# Changing the page with JavaScript: my answers

## 1. A classmate wants to add a line to the list `<ul id="cart-list">`.

```js
const list = document.querySelector("cart-list");
const line = document.createElement("li");
line.textContent = "ruler RM3";
list.append(line);
```

(a) Describe what happens when this code runs.

(b) Explain why the code does not add the line.

(c) Write the wrong line and the corrected line.

**Answers

(a) It throws a TypeError because list is null.

(b) The selector looks for a <cart-list> tag, not an element with that ID.

(c) Wrg. document.querySelector("cart-list")  
Correct: document.querySelector("#cart-list")  this not confirm answer


## 2. A classmate wants to show "eraser RM2" as a new line in the list `<ul id="cart-list">`. The page shows no new line, and the Console shows no error.

```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "eraser RM2";
console.log(line.textContent);
```

(a) Explain why the page shows no new line.

(b) Write the line that the classmate must add.

**Answers

(a) The code creates the line but never adds it to the page.

(b) list.append(line);


## 3. The page has a list `<ul id="cart-list">` with three `<li>` elements. A classmate wants all three lines to get the class `bargain`, but only the first one gets it.

```js
const line = document.querySelector("#cart-list li");
line.classList.add("bargain");
```

(a) Explain why only the first line gets the class.

(b) Write the corrected code, so that all three lines get the class.  (i don't understand the question)

**Answers

(a) querySelector returns only the first matching line.



## 4. A customer types their name in a form, and the page shows it in a heading. A classmate's code is below. The customer types `<b>Ali</b>`.

```js
const title = document.querySelector("#title");
const customerName = "<b>Ali</b>";
title.textContent = "Welcome, " + customerName;
```

(a) State what the heading shows.

(b) Explain why the heading shows this text.

**Answers

(a) Welcome, <b>Ali</b>

(b) textContent displays the characters; 


## 5. This function shows the names of the items in the list `<ul id="cart-list">`. The page starts with an empty list.

```js
const list = document.querySelector("#cart-list");

function showNames(names) {
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]);
```

(a) State how many lines the list shows after the three calls.

(b) Explain this number.

(c) Write the corrected showNames, so that the list shows only the items of the last call.

**Answers

(a) It shows 5 lines.

(b) Each call appends the items

(c)

```js
function showNames(names) {
  list.textContent = "";
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}
```


## 6. In the challenge, `showShelf(cart, maxPrice)` shows each item that costs `maxPrice` or less in the list `#shelf`, and changes the heading `#shelf-title` to `Bargains (2)`, with the number of items on the shelf. A classmate's version writes the heading with this line.

```js
shelfTitle.textContent = "Bargains (" + cart.length + ")";
```

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | The shelf shows | The heading |
| --- | --- | --- |
| `showShelf(cart, 10)` | pen RM5, pencil RM8 | `Bargains (2)` |
| `showShelf(cart, 4)` | No bargains today | `Bargains (0)` |
| `showShelf([], 10)` | No bargains today | `Bargains (0)` |
| `showShelf(cart, 30)` | all four items | `Bargains (4)` |

(a) Identify the calls in the table that give a wrong heading with the classmate's version.

(b) State the heading that each of these calls shows.

**Answers

(a) `showShelf(cart, 10 ,4)

(b) Both show Bargains (4)...