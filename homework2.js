/*Умовні конструкції · Цикли · Функції

Напишіть програму, яка отримує вік користувача (збережіть у змінну) та виводить у консоль:
"Дитина" — якщо вік менше 12
"Підліток" — від 12 до 17 включно
"Дорослий" — від 18 до 64 включно
"Пенсіонер" — 65 і більше
Використайте if / else if / else.
Приклад:

Вхід: age = 15
Вихід: "Підліток"
*/

var age = 64.2;// here we can change the value of age to test different cases. For example, if we set age to 10, it will output "Дитина". If we set age to 20, it will output "Дорослий". If we set age to 70, it will output "Пенсіонер".

if (age < 12) {
  console.log("Дитина");
} else if (age >= 12 && age <= 17) {
  console.log("Підліток");
} else if (age >= 18 && age <= 64) {
  console.log("Дорослий");
} else {
  console.log("Пенсіонер");
};


/*Є числова оцінка від 0 до 100. Використовуючи switch(true) та умови в case, виведіть літерну оцінку:
90–100 → "A"
70–89 → "B"
50–69 → "C"
0–49 → "F"
Підказка: switch(true) { case (score >= 90): ... break; }
*/

var score = 45; // here we can change the value of score to test different cases. For example, if we set score to 95, it will output "A". If we set score to 75, it will output "B". If we set score to 60, it will output "C". If we set score to 30, it will output "F". If we set score to -5 or 105, it will output "Invalid score" because it's outside the valid range of 0-100.  

switch (true) {
  case (score >= 90 && score <= 100):
    console.log("A");
    break;
  case (score >= 70 && score <= 89):
    console.log("B");
    break;
  case (score >= 50 && score <= 69):
    console.log("C");
    break;
  case (score >= 0 && score <= 49):
    console.log("F");
    break;
  default:
    console.log("Invalid score");                
};    


/*Створіть змінну month з числом від 1 до 12. Використовуючи switch з групуванням (без break між певними case), виведіть назву сезону:
12, 1, 2 → "Зима"
3, 4, 5 → "Весна"
6, 7, 8 → "Літо"
9, 10, 11 → "Осінь"
Якщо число не від 1 до 12, виведіть "Невірний місяць".*/


var month = 8; // here we can change the value of month to test different cases. For example, if we set month to 1, it will output "Зима". If we set month to 4, it will output "Весна". If we set month to 7, it will output "Літо". If we set month to 10, it will output "Осінь". If we set month to 0 or 13, it will output "Невірний місяць" because it's outside the valid range of 1-12. 

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Зима");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Весна");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Літо");
    break;
  case 9:
  case 10:
  case 11:
    console.log("Осінь");
    break;
  default:
    console.log("Невірний місяць"); // here we use default case to handle invalid month numbers that are not between 1 and 12.  
};  



/*
Використовуючи цикл for, виведіть числа від 1 до 30. Але:
Якщо число ділиться на 3 — виведіть "Fizz"
Якщо ділиться на 5 — виведіть "Buzz"
Якщо ділиться і на 3, і на 5 — виведіть "FizzBuzz"
Інакше — виведіть саме число
Приклад: 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz...

Дано число n (наприклад, 91). 
За допомогою циклу while знайдіть його найменший дільник більший за 1
 Використайте break для виходу з циклу, як тільки дільник знайдено.

Вхід: n = 91
Вихід: "Найменший дільник: 7" */

for (var i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
};

var n = 80; // here we can change the value of n to test different cases. For example, if we set n to 91, it will output "Найменший дільник: 7". If we set n to 100, it will output "Найменший дільник: 2". If we set n to 17, it will output "Найменший дільник: 17" because it's a prime number. If we set n to 1, it will not find any divisor greater than 1 and will not output anything.  
var divisor = 2; // we start checking for divisors from 2, since we are looking for the smallest divisor greater than 1. If n is divisible by 2, it will be the smallest divisor. If not, we will check for 3, then 4, and so on until we find a divisor or reach n itself. If n is prime, the smallest divisor will be n itself. 

while (divisor <= n) {
  if (n % divisor === 0) {
    console.log("Найменший дільник: " + divisor);
    break;
  }
  divisor++;
};    


/*Виведіть усі числа від 1 до 100, які НЕ містять цифру 3 та цифру 7.
 Використайте continue для пропуску "нещасливих" чисел.

Вихід: 1, 2, 4, 5, 6, 8, 9, 10, 11, 12, 14, ...
(пропускаємо 3, 7, 13, 17, 23, 27, 30–39, ...)

Підказка: перетворіть число на рядок через String(i), 
потім перевірте чи містить він '3' або '7' через String(i).includes('3'). */

for (var i = 1; i <= 100; i++) {
  var string = String(i);
  if (string.includes('3') || string.includes('7')) {
    continue;     
  }
  console.log(i);
};    


/*
Створіть функцію greet(name, greeting), яка повертає рядок привітання. 
Якщо name не передано - використовувати "Гість", якщо greeting не передано - "Привіт".

greet() → "Привіт, Гість!" 
greet("Денис") → "Привіт, Денис!" 
greet("Оля", "Вітаю") → "Вітаю, Оля!"
*/

function greet(name, greeting) {
  if (name === undefined) {
    name = "Гість";
  }
  if (greeting === undefined) {
    greeting = "Привіт";
  }
  return greeting + ", " + name + "!";
};

console.log(greet()); // here we call greet() without any arguments, so it will use the default values for both name and greeting, resulting in "Привіт, Гість!". 
console.log(greet("Денис")); // here we call greet() with only the name argument, so it will use the default greeting "Привіт" and the provided name "Денис", resulting in "Привіт, Денис!".
console.log(greet("Оля", "Вітаю")); // here we call greet() with both name and greeting arguments, so it will use the provided greeting "Вітаю" and the provided name "Оля", resulting in "Вітаю, Оля!".


/*Створіть змінну calculate.
 Використовуючи switch,
присвойте їй різні Function Expression в залежності від значення змінної operation:
"add" → функція, яка повертає a + b
"subtract" → функція, яка повертає a - b
"multiply" → функція, яка повертає a * b
"divide" → функція, яка повертає a / b (з перевіркою ділення на 0!)


let operation = "multiply";
// ... ваш switch ...
  console.log(calculate(6, 7)); // 42
*/

let operation = "multiply";
let calculate;    
switch (operation) {
  case "add":
    calculate = function(a, b) {
      return a + b;
    };
    break;
  case "subtract":
    calculate = function(a, b) {
      return a - b;
    };
    break;
  case "multiply":
    calculate = function(a, b) {
      return a * b;
    };
    break;
  case "divide":
    calculate = function(a, b) {
      if (b === 0) {
        return "Помилка: ділення на нуль!";
      }
      return a / b;
    };
    break;
  default:
    console.log("Невірна операція");
};

console.log(calculate(6, 7)); // 42  


/*Напишіть функцію repeatAction(n, callback), 
яка викликає передану функцію callback рівно n разів, 
передаючи їй поточний номер ітерації (починаючи з 1).

repeatAction(3, console.log);
// 1
// 2
// 3

repeatAction(4, function(i) {
console.log("Крок " + i + " з 4");
}); 
// Крок 1 з 4 
// Крок 2 з 4 
// Крок 3 з 4 
// Крок 4 з 4
*/

function repeatAction(n, callback) {
  for (var i = 1; i <= n; i++) {
    callback(i);
  }
};

repeatAction(3, console.log);

repeatAction(4, function(i) {
  console.log("Крок " + i + " з 4"); 
});       


/*
Напишіть функцію generatePassword(length), 
яка генерує випадковий пароль заданої довжини із букв (великих та малих) і цифр.
За замовчуванням довжина — 8 символів.

generatePassword() → "kA3mR9xQ"
generatePassword(12) → "Hn4Kp8wLm2Yd"

Підказка: let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
 та використайте Math.random() + Math.floor().
*/

function generatePassword(length = 8) {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let password = "";
  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  return password;
};

console.log('password8:', generatePassword());  // here we call generatePassword() without an argument, so it will use the default length of 8 characters.  
console.log('password12:', generatePassword(12)); //here we specify the length of the password as 12 characters but can be any number we want. If we call generatePassword() without an argument, it will default to 8 characters.
