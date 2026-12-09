# Chapter 14 — Array `map()`

## Overview

`Array.prototype.map()` creates a new array by applying a callback function to every element of an existing array.

```javascript
const num = [5, 10, 15, 20]
const double = num.map(number => number * 2)

console.log(double) // [10, 20, 30, 40]
```

The callback receives:

1. The current element
2. The element's index
3. The original array

```javascript
const result = num.map((number, index, originalArray) => {
  return number + index
})
```

## Equivalent `for` Loop

`map()` is often shorter than writing a loop:

```javascript
const double = []

for (let i = 0; i < num.length; i++) {
  double.push(num[i] * 2)
}
```

Both approaches visit every element, but `map()` expresses the transformation directly and returns a new array.

## Functional Programming Style

`map()` is commonly used in functional programming because it:

- Accepts a function as a callback
- Produces a new array
- Does not require manual loop code
- Encourages transforming data rather than mutating it

```javascript
const numbers = [1, 2, 3]
const squares = numbers.map(number => number * number)

console.log(numbers) // [1, 2, 3]
console.log(squares) // [1, 4, 9]
```

The original `numbers` array is unchanged.

## Time and Space Complexity

For an array with `n` elements:

- Time complexity: $O(n)$
- Space complexity: $O(n)$ for the returned array

The callback runs once for each element.

## Use the Right Method

| Method | Use it to |
|---|---|
| `map()` | Transform every element and return a new array |
| `forEach()` | Perform an action for each element |
| `filter()` | Keep elements that match a condition |
| `reduce()` | Combine elements into one result |
| `find()` | Return the first matching element |
| `for` / `for...of` | Need early stopping or detailed loop control |

## Example

```javascript
const users = [
  { name: 'A', age: 20 },
  { name: 'B', age: 25 }
]

const names = users.map(user => user.name)

console.log(names) // ['A', 'B']
```
