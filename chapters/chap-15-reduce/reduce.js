// This code demonstrates the use of the `reduce` method in JavaScript to calculate the sum of all elements in an array.
// numbers
const list = [1, 2, 3, 4, 5];
// Calculate the sum of all elements in the array
const sum = list.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);
console.log(sum); // Output: 15

// string 
const words = [ 'conquerd ', 'I','the','world'];
// Swap the first two words in the array
[words[0], words[1]] = [words[1], words[0]];
// Join the words into a sentence
const sentance = words.reduce( (acc,current)=>{
    return acc +' '+current 
})

console.log(sentance) // Output: conquerd I the world