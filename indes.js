// 1) 
function calculateDifference(a, b) {
  return a - b;
}

// 2) 
function isOdd(num) {
  return num % 2 !== 0;
}

// 3) 
function findMin(arr) {
  return Math.min(...arr);
}

// 4) 
function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

// 5)
function sortArrayDescending(arr) {
  return [...arr].sort((a, b) => b - a);
}

// 6) 
function lowercaseFirstLetter(str) {
  if (!str) return str;
  return str[0].toLowerCase() + str.slice(1);
}

// 7) 
function findAverage(arr) {
  if (arr.length === 0) return 0;
  const sum = arr.reduce((acc, num) => acc + num, 0);
  return sum / arr.length;
}

// 8) 
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}