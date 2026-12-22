# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?

The Console shows the heading, description, box, and note elements. Inside container, the box has the highlight` class and the “Click me” button is added. The note is removed.


## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?


The calls print 1, 1, 2, true, false, false, and true. The page is left with the description and “Click me”, “Save”, and “Cancel” buttons; the box, note, and heading are removed.

## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

The dot is treated as part of the class name, so the CSS selector does not match. Remove the dot:
```js
const box = document.querySelector("#box");
box.classList.add("is-blue");
```


## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

querySelectorAll returns a list, so notes.remove throws a TypeError. Use querySelector to get the note:

```js
const note = document.querySelector("#removable-note");
note.remove();
```


## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

looks for  <heading> tag, so it returns null and setting textcountnet throws a TypeError. Use heading to select the element by its ID.

