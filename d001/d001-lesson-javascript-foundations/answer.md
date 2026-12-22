# JavaScript foundations: my answers

## 1. After this code, what value does each name point to?

```js
let price = 20;
let oldPrice = price;
price = price - 5;
oldPrice = price + 1;

At the end, `price` is `15` and `oldPrice` is `16`.

## 2. What are the two lines of output? Why is `total` not 41?

The output is
5
NaN

## 3. What changes when delivery is free for orders greater than 50?

Change the condition from subtotal >= 50 to subtotal > 50`. With the new rule, a subtotal of exactly RM50 is no longer eligible for free delivery.

| Function call | Old result | New result | 

calculateOrderTotal(10, 5)`  RM50 | RM55 
calculateOrderTotal(49, 1)`  RM54 | RM54 
calculateOrderTotal(51, 1)`  RM51 | RM51 
alculateOrderTotal(25, 2)`  RM50  | RM55 

The calls that change are calculateOrderTotal(10, 5) and calculateOrderTotal(25, 2)`. Both have a subtotal of exactly RM50.

## 4. Does moving the guard below the free-delivery check cause a wrong result when the unit price is 0 or more?

No. If the quantity is 0 or less and the unit price is non-negative, the subtotal cannot be RM50 or more. The free-delivery check will not run, and the guard will still return `null`. So no call gives a different result.

## 5. What happens when you call `calculateOrderTotal(12, 3)` with this version? How do you fix it?

It throws a ReferenceError: subtotal is declared inside the if` block, so it is not available in the code outside that block.

Declare subtotal outside the if` block, after checking the quantity:

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

With `calculateOrderTotal(12, 3)`, the subtotal is RM36, so the function returns RM41 after adding the RM5 delivery fee.

## 6. Which subtotals should you test when the delivery fee changes?

Test the values just below and at each threshold:

- At RM30: RM29 costs RM8 for delivery RM30 cost RM5.
- At RM50: RM49 costs RM5 for delivery RM50 has free delivery.

## 7. Which call gives a wrong result if the member check comes before the guard?

The incorrect call is calculateMemberTotal(12, 0, true). If the member check runs first, the function returns `0 for the subtotal instead of checking the quantity. It should return null, because a quantity of 0 is not a valid order.

For comparison, the calls in the table should return:

| Call | Result |

| `calculateMemberTotal(12, 3, false)` | 41 |
| `calculateMemberTotal(12, 3, true)` | 36 |
| `calculateMemberTotal(12, 0, true)` | `null` |
| `calculateMemberTotal(6, 9, false)` | 54 |
| `calculateMemberTotal(6, 10, false)` | 50 |
| `calculateMemberTotal(5, 10, false)` | 45 |
| `calculateMemberTotal(5, 10, true)` | 40 |
