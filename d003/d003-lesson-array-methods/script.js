function showBargains(cart, maxPrice) {
  const labels = cart
    .filter(function (item) {
      return item.price <= maxPrice;
    })
    .map(function (item) {
      return item.name + " RM" + item.price;
    });

  if (labels.length === 0) {
    return "No bargains today";
  }

  return labels.join(", ");
}

function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    return {
      name: item.name,
      price: Math.max(0, item.price - discount),
    };
  });
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

console.log(showBargains(cart, 10)); // pen RM5, pencil RM8
console.log(showBargains(cart, 4)); // No bargains today

console.log(makeSaleCart(cart, 6));
// [
//   { name: 'notebook', price: 6 },
//   { name: 'pen', price: 0 },
//   { name: 'bag', price: 24 },
//   { name: 'pencil', price: 2 }
// ]

console.log(cart); // Original prices are unchanged