# Array methods: my answers

## 1. A classmate wants an array with the name of each item: `[ 'pen', 'bag' ]`.

```js
const cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

const names = cart.forEach(function (item) {
  return item.name;
});

console.log(names);
```

(a) State what the code prints.

(b) Explain this output, using the value that `forEach` returns.

(c) Identify the method that the classmate must use.

(d) Write the corrected code with that method, and state what the corrected code prints.  (i don't understand the question)  

Answers

(a) It prints undefined.

(b) Each runs the callback for each item, but it does not collect the callback's return values. Its own return value is always undefined.

(c) Use map, which build a new array from the values returned by the callback.




## 2. A classmate wants the price of the first item that costs less than RM10. They expect `5`.

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const cheap = cart.filter(function (item) {
  return item.price < 10;
});

console.log(cheap.price);
```

(a) State what the code prints.

(b) Explain this output, using the value that `filter` returns.

(c) Identify the method that the classmate must use.

(d) Write the corrected code with that method, and state what the corrected code prints.

Answers

(a) It prints undefined.

(b) filter returns an array containing the pen and the pencil. That array does not have a price property, so cheap.price is undefined.

(c) Use find to get the first item that matches the condition.

(d)

```js
const cheap = cart.find(function (item) {
  return item.price < 10;
});


## 3. A classmate wants the labels of the items of RM10 or less: `[ 'pen RM5' ]`. They put `map` before `filter`.

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const labels = cart
  .map(function (item) {
    return item.name + " RM" + item.price;
  })
  .filter(function (label) {
    return label.price <= 10;
  });

console.log(labels);
```

(a) State what the code prints.

(b) Explain this output, using the values that `filter` gets from `map`.

(c) Write the corrected code for `labels`, and state what the corrected code prints.

**Answers

(a) It prints [].

(b) map gives filter strings, not objects. Since label are prices  undefined`, string passes the test.

(c) Filter the item objects first, while their prices are available, and then turn the matching items into labels:

```js
const labels = cart
  .filter(function (item) {
    return item.price <= 10;
  })
  .map(function (item) {
    return item.name + " RM" + item.price;
  });

console.log(labels); // ["pen RM5"]
```


## 4. `getPrice` must return the price of the item with the name `name`.

```js
function getPrice(cart, name) {
  const found = cart.find(function (item) {
    return item.name === name;
  });
  return found.price;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(cart, "pen"));
console.log(getPrice(cart, "ruler"));
```

(a) State what the two calls print.

(b) State what the function must do when the item is not in the cart.

**Answers

(a) The first call prints 5 the second throws a TypeError because no ruler is found.

(b) Check whether an item was found before reading its price; return underfined if it was not.


## 5. The receipt must show the names as `notebook, pen, bag`. A classmate writes this code.

```js
const names = ["notebook", "pen", "bag"];
console.log(names.toString());
```

(a) State what the code prints.

(b) Write the wrong line and the corrected line, and state what the corrected code prints.

**Answers

(a) It prints notebook,pen,bag, with no spaces after the commas.

(b) Use `join(", ")` instead of `toString()` to add spaces: `console.log(names.join Output: notebook , pen, bag.


## 6. `showBargains(cart, maxPrice)` returns one line with every item that costs `maxPrice` or less, for example `pen RM5, pencil RM8`, or `No bargains today` when there are none. A classmate's version keeps the items with `item.price < maxPrice`.

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | Result |
| --- | --- |
| `showBargains(cart, 10)` | `pen RM5, pencil RM8` |
| `showBargains(cart, 12)` | `notebook RM12, pen RM5, pencil RM8` |
| `showBargains(cart, 4)` | `No bargains today` |
| `showBargains([], 10)` | `No bargains today` |

(a) Identify the call in the table that gives a wrong result with the classmate's version.

(b) State what the call returns with the classmate's version.

**Answers

(a) showBargains(cart, 12) gives the wrong result.

(b) The classmate's version returns pen RM5, pencil RM8. It leaves out the notebook because its price is 12, and 12  is false. The condition needs to be item.price <= maxPrice`.


## 7. In the challenge, `makeSaleCart(cart, discount)` returns a new cart in which each item costs `discount` less, and it must not change `cart`. A classmate writes this version.

```js
function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    item.price = item.price - discount;
    return item;
  });
}

const cart = [{ name: "pen", price: 5 }];
const saleCart = makeSaleCart(cart, 1);

console.log(cart[0].price);
console.log(saleCart === cart);
console.log(saleCart[0] === cart[0]);
```

(a) State the three lines of output.

(b) Identify the rule that the classmate's version breaks.

(c) Explain why the classmate's version breaks that rule.  (i don't understand sir )

**Answers

(a)

text
4
false
true
```

(b) It breaks the rule that the original cart must not be changed.

