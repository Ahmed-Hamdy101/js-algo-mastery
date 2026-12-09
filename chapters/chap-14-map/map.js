
/**
 * main idea: so instead of writing a for loop to double each number in the array, we can use the map method to do that in one line of code.
 * also map is functional-programming style 
 */

// Create an array of numbers
const num = [5, 10, 15, 20] ;

// Double each number in the array
const double = num.map( num => num * 2 ) ;

console.log(double) ;
