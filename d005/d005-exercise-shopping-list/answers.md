# Shopping list: my answers

## 1. What did the list and the message show after each of the seven actions in Part 1?

| Action | List | Message |
| --- | --- | --- |
| Add `  rice ` | `rice` | `rice added.` |
| Add `tea` | `rice`, `tea` | `tea added.` |
| Add spaces only | `rice`, `tea` | `Enter an item.` |
| Add `tea` | `rice`, `tea`, `tea` | `tea added.` |
| Click Clear | Empty | `List cleared.` |
| Click Clear again | Empty | `List cleared.` |
| Add `milk` | `milk` | `milk added.` |

## 2. What did the list and the message show after each of the eight actions in "Extra rules"?

| Action | List | Message |
| --- | --- | --- |
| Enter `rice` | `rice` | `rice added.` |
| Add `Rice` | `rice` | `Rice is already on the list.` |
| Enter `tea` | `rice`, `tea` | `tea added.` |
| Enter `eggs` | `rice`, `tea`, `eggs` | `eggs added.` |
| Remove `tea` | `rice`, `eggs` | `tea removed.` |
| Remove `eggs` | `rice` | `eggs removed.` |
| Enter `TEA` | `rice`, `TEA` | `TEA added.` |
| Click Clear | Empty | `List cleared.` |
| Then enter `rice` | `rice` | `rice added.` |

## 3. A classmate's Clear button is below. The list has `rice` and `tea`. The user clicks Clear, then types `milk` and clicks Add. What does the list show after each action? Why? What do they change?

```js
clearButton.addEventListener("click", function () {
  shoppingList.replaceChildren();
  message.textContent = "List cleared.";
});
```

After Clear, the visible list is empty and the message is `List cleared.`, but `items` still contains `rice` and `tea`. When `milk` is added, `renderItems()` uses that unchanged array, so the list shows `rice`, `tea`, and `milk`. Clear the array with `items.splice(0, items.length)` and call `renderItems()` before setting the message.

## 4. A classmate's `renderItems()` is below. The user adds `rice`, then `tea`, then `milk`. How many lines does the list show after the third Add? Why? What do they change?

```js
function renderItems() {
  items.forEach(function (item) {
    const line = document.createElement("li");
    line.textContent = item;
    shoppingList.append(line);
  });
}
```

The list shows six lines after the third Add. Each call appends every item in `items` without first removing the lines already on the page: one line after adding `rice`, two more after adding `tea`, and three more after adding `milk`. Call `shoppingList.replaceChildren()` at the start of `renderItems()` so it clears the old lines before rebuilding the list.





