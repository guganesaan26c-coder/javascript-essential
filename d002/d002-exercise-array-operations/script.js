const favoriteFoods = [
  "pizza",
  "sushi",
  "nasi lemak",
  "roti canai",
  "ice cream",
];

function printItems(items) {
  for (let i = 0; i < items.length; i++) {
    console.log(items[i]);
  }
}

// 1. test
printItems(favoriteFoods);

// 2.  
const pushResult = favoriteFoods.push("laksa");
console.log(pushResult);
printItems(favoriteFoods);

// 3
const popResult = favoriteFoods.pop();
console.log(popResult);
printItems(favoriteFoods);

// 4. 
const shiftResult = favoriteFoods.shift();
console.log(shiftResult);
printItems(favoriteFoods);

// 5. 
const unshiftResult = favoriteFoods.unshift("cendol");
console.log(unshiftResult);
printItems(favoriteFoods);

// 6. 
const spliceResult = favoriteFoods.splice(1, 1);
console.log(spliceResult);
printItems(favoriteFoods);

// 7. 
const selectedFoods = favoriteFoods.slice(0, 3);
console.log(selectedFoods);
printItems(favoriteFoods);

// 8. -
console.log(favoriteFoods);
console.log(selectedFoods);

favoriteFoods = ["cendol", "nasi lemak", "roti canai", "ice cream"];
selectedFoods = ["cendol", "nasi lemak", "roti canai"];
