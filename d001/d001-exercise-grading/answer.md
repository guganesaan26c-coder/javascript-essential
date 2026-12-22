# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?
A
B
B
C
C
D
D
F
null
null
null


## 2. What was the output of the six calls in "Extra rules"?

Score 95: A
Score 94.5: A
Score 89.5: B
Score 59.5: F
null
null

## 3. A classmate wrote the checks from the lowest grade up. Which grades can this function return? Give one score that gets a wrong grade, and explain why ?
  the funcation can only return d or f . any score  of 60 or other than higher such as 90 gets the wrong grade bcs the first if statement catach it and immediately exits the function
```js
function determineGrade(score) {
  if (score >= 60) {
    return "D";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 90) {
    return "A";
  }
  return "F";
}
