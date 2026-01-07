// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:
// Input: "hello"
// Output: "olleh"

// Solution :
const input = 'hello';
const reverseStr = (input) => {
  return input.split('').reverse().join('');
};

console.log(reverseStr(input));

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:
// Input: "programming"
// Output: 3

// Solution :
const vowelsCheck = (input) => {
  let count = 0;
  const inputS = input.toLowerCase();
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  for (const vowel of inputS) {
    if (vowels.includes(vowel)) {
      count++;
    }
  }
  return count;
};
console.log(vowelsCheck('programming'));

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

// Solution :
const palindromeCheck = (input) => {
  const palindromeStr = input.split('').reverse().join('');
  if (palindromeStr === input) {
    return true;
  } else {
    return false;
  }
};
console.log(palindromeCheck('madam'));

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:
// Input: [5, 1, 9, 3]
// Output: 9

// Solution :
const maxNumber = (input) => {
  let max = input[0];
  for (const maxNum of input) {
    if (maxNum > max) {
      max = maxNum;
    }
  }
  return max;
};
console.log(maxNumber([5, 10, 9, 3, 14]));

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:
// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

// Solution :
const uniqueArr = (input) => {
  const num = [];
  for (const inputNum of input) {
    if (!num.includes(inputNum)) {
      num.push(inputNum);
    }
  }
  return num;
};
console.log(uniqueArr([1, 1, 2, 2, 3, 4, 4, 5, 5]));

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:
// Input: [1, 2, 3, 4]
// Output: 10

// Solution :
const numberSum = (inputArr) => {
  let sum = 0;
  for (const num of inputArr) {
    sum = sum + num;
  }
  return sum;
};
console.log(numberSum([1, 2, 3, 4, 5]));

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:
// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

// Solution :
const evenNumber = (input) => {
  const arr = [];
  for (const num of input) {
    if (num % 2 === 0) {
      arr.push(num);
    }
  }
  return arr;
};
console.log(evenNumber([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:
// Input: "hello world"
// Output: "Hello World"

// Solution :

const capitalizeFirstLetter = (sentence) => {
  const words = sentence.split(' ');
  const capitalizedWords = [];
  for (const word of words) {
    const capitalized = word.charAt(0).toUpperCase() + word.slice(1);
    capitalizedWords.push(capitalized);
  }
  return capitalizedWords.join(' ');
};
console.log(capitalizeFirstLetter('hello world'));

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:
// Input: 5
// Output: 120

// Solution :
const factorial = (number) => {
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result = result * i;
  }
  return result;
};
console.log(factorial(5));

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:
// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself

// Example Output:
// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

// Solution :
const pingPongChallenge = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log('PingPong');
    } else if (i % 3 === 0) {
      console.log('Ping');
    } else if (i % 5 === 0) {
      console.log('Pong');
    } else {
      console.log(i);
    }
  }
};
pingPongChallenge();
