//Вариант 5

// Задание 1: a) join

// Задание 2
const n = 7;
let factorial = 1;

for (let i = 1; i <= n; i++) {
  factorial *= i;
}

console.log(factorial);

// Задание 3
function getAveragePrice(products) {
  let total = 0;

  for (const item of products) {
    total += item.price;
  }

  return total / products.length;
}

const products = [
  { product: "Bread", price: 40 },
  { product: "Milk", price: 60 },
  { product: "Cheese", price: 120 }
];

console.log(getAveragePrice(products)); 

// Задание 4
const str = "programming";

const vowels = "aeiouyAEIOUY";
const result = {};

for (const char of str) {
  if (vowels.includes(char)) {
    result[char] = (result[char] || 0) + 1;
  }
}

console.log(result);