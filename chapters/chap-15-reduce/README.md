# Chapter 15: Reduce

`Array.prototype.reduce()` combines every element in an array into one final value.

## Syntax

```js
array.reduce(callback, initialValue);
```

The callback receives:

```js
(accumulator, currentValue, currentIndex, array) => {}
```

- `accumulator`: the value carried through each iteration
- `currentValue`: the current array element
- `currentIndex`: the index of the current element
- `array`: the original array

## Sum numbers

```js
const list = [1, 2, 3, 4, 5];

const sum = list.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log(sum); // 15
```

Starting with `0` is important because it defines the beginning value and makes the sum work correctly even for an empty array.

## Combine strings

```js
const words = ["I", "conquered", "the", "world"];

const sentence = words.reduce((accumulator, currentWord) => {
  return accumulator + " " + currentWord;
});

console.log(sentence); // " I conquered the world"
```

Using `reduce()` without an initial value uses the first array element as the accumulator. This means the callback starts with the second element.

To avoid a leading space, provide an initial value:

```js
const sentence = words.reduce((accumulator, currentWord) => {
  return accumulator === ""
    ? currentWord
    : accumulator + " " + currentWord;
}, "");

console.log(sentence); // "I conquered the world"
```

An even simpler way to join array elements is:

```js
console.log(words.join(" ")); // "I conquered the world"
```

## Swapping array elements

Array destructuring swaps two values without a temporary variable:

```js
const words = ["conquered", "I", "the", "world"];

[words[0], words[1]] = [words[1], words[0]];

console.log(words); // ["I", "conquered", "the", "world"]
```

A comma-only expression does not perform the same operation:

```js
words[0], words[1] = words[1], words[0]; // Incorrect swap
```

## Key takeaway

Use `reduce()` when you need to transform an array into a single value. Always choose an initial value that matches the result you want, such as:

- `0` for a sum
- `""` for a string
- `[]` for an array
- `{}` for an object
