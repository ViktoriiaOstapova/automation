import {
  capitalize,
  truncate,
  clamp,
  randomInt
} from './utils/index.js';

console.log(capitalize('hello world'));
console.log(truncate('Довгий текст', 6));
console.log(clamp(150, 0, 100));
console.log(randomInt(1, 10));