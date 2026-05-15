"use strict";
/*
 ДОМАШНЄ ЗАВДАННЯ
 Тема: Масиви та Об'єкти в JavaScript

 Інструкція:
 - Кожне завдання потрібно виконати у відведеному місці (після коментаря "Ваш код тут:")
 - Використовуй console.log() для перевірки результатів
 - Не видаляй умову завдання
 */


// ============================================================
// Завдання 1
// ============================================================
/**
 Є масив чисел. Знайди суму всіх елементів масиву.

 Очікуваний результат:
 sumNumbers([1, 2, 3, 4, 5]) => 15
 sumNumbers([10, 20, -5]) => 25
 */

function sumNumbers(arr) {   
    // Ваш код тут:
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }
    return sum;      
}

console.log(sumNumbers([1, 2, 3, 4, 5]));
console.log(sumNumbers([10, 20, -5]));


// ============================================================
// Завдання 2
// ============================================================
/**
 Є масив рядків із іменами студентів.
 Відфільтруй тільки ті імена, які починаються на літеру "А" (або "а").
 Поверни новий масив.

 Очікуваний результат:
 filterByLetter(["Андрій", "Богдан", "Аліна", "Олег", "Антон"]) => ["Андрій", "Аліна", "Антон"]
 */

function filterByLetter(names) {

    let result = [];

    for (let i = 0; i < names.length; i++) {
        let name = names[i];
        if (name[0] === "А" || name[0] === "а") {
            result.push(name);
        }
    }
    return result;
}

console.log(filterByLetter(["Андрій", "Богдан", "Аліна", "Олег", "Антон", "аріана"]));

// ============================================================
// Завдання 3
// ============================================================
/**
 Є масив чисел. Поверни новий масив, де кожне число замінено на його квадрат.
 Числа, які менше нуля, виключи з результату.

 Очікуваний результат:
 squarePositive([1, -2, 3, -4, 5]) => [1, 9, 25]
 */

function squarePositive(arr) {
    // Ваш код тут:

    let result = [];
    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        if (num >= 0) {
            result.push(num * num);
        }
    }
        return result;
}    

console.log(squarePositive([1, -2, 3, -4, 5]));


// ============================================================
// Завдання 4
// ============================================================
/**
 Є масив об'єктів, де кожен об'єкт описує товар у магазині.
 Знайди всі товари, ціна яких менше 100 грн, і поверни масив тільки їхніх назв.

 Очікуваний результат:
 getCheapProducts(products) => ["Ручка", "Олівець"]
 */


 var products = [
    { name: "Ноутбук", price: 25000 },
    { name: "Ручка",   price: 15 },
    { name: "Олівець", price: 8 },
    { name: "Монітор", price: 8000 }
];

function getCheapProducts(arr) {
    // Ваш код тут:

    let result = [];
    for (let i = 0; i < arr.length; i++) {
        let product = arr[i];
        if (product.price < 100) {
             result.push(product.name);
        }
    }
       return result;
}

console.log(getCheapProducts(products));


// ============================================================
// Завдання 5
// ============================================================
/**
 Напиши функцію, яка отримує масив чисел і повертає об'єкт із такими властивостями:
   - min  — мінімальне число
   - max  — максимальне число
   - sum  — сума всіх чисел
   - avg  — середнє значення (округлити до 2 знаків після коми)

 Очікуваний результат:
 getStats([3, 7, 1, 9, 4]) => { min: 1, max: 9, sum: 24, avg: 4.80 }
 */

function getStats(arr) {
    // Ваш код тут:
    let min = arr[0];
    let max = arr[0];
    let sum = 0;
      for (let i = 0; i < arr.length; i++) {
            let num = arr[i];
            sum = sum + num;                 
        if (num < min) {
            min = num;
        }
        if (num > max) {
            max = num;
        }
    }
          let avg = sum / arr.length;
           avg = avg.toFixed(2);
            return {
        min: min,
        max: max,
        sum: sum,
        avg: avg
    };
}           

console.log(getStats([3, 7, 1, 9, 4]));


// ============================================================
// Завдання 6
// ============================================================
/**
 Є масив об'єктів — список студентів із їхніми оцінками.
 Відсортуй студентів за оцінкою від найвищої до найнижчої
 і виведи їхні імена у новому масиві.

 Очікуваний результат:
 sortByGrade(students) => ["Оксана", "Михайло", "Дарина", "Іван"]
 */

var students = [
    { name: "Іван",    grade: 72 },
    { name: "Оксана",  grade: 95 },
    { name: "Михайло", grade: 88 },
    { name: "Дарина",  grade: 79 }
];

function sortByGrade(arr) {
    // Ваш код тут:
 arr.sort(function(a, b) {
     return b.grade - a.grade;
    });
let result = [];
   for (let i = 0; i < arr.length; i++) {
    result.push(arr[i].name);
    }
     return result;
}

console.log(sortByGrade(students));


// ============================================================
// Завдання 7
// ============================================================
/**
 Напиши функцію, яка об'єднує два масиви, видаляє дублікати
 і повертає відсортований результат за зростанням.

 Очікуваний результат:
 mergeUnique([1, 3, 5], [3, 5, 7]) => [1, 3, 5, 7]
 mergeUnique([2, 2, 4], [4, 6])    => [2, 4, 6]
 */

function mergeUnique(arr1, arr2) {
    // Ваш код тут:

    let merged = arr1.concat(arr2);
    let result = [];
    for (let i = 0; i < merged.length; i++) {
          let num = merged[i];
           if (!result.includes(num)) {
            result.push(num);
        }
    }
     result.sort(function(a, b) {
        return a - b;
    });
       return result;
}

console.log(mergeUnique([1, 3, 5], [3, 5, 7]));
console.log(mergeUnique([2, 2, 4], [4, 6]));


// ============================================================
// Завдання 8
// ============================================================
/**
 Є об'єкт, що описує людину. Напиши функцію, яка:
   1. Перевіряє, чи є в об'єкта властивість "email"
   2. Якщо є — виводить "Email: <значення>"
   3. Якщо немає — додає властивість email зі значенням "не вказано" і виводить повідомлення про це

 Очікуваний результат (для першого об'єкта):
 checkEmail(person1) => "Email: john@example.com"

 Очікуваний результат (для другого об'єкта):
 checkEmail(person2) => "Email не вказано, додано значення за замовчуванням"
 */

var person1 = { name: "Джон",  age: 30, email: "john@example.com" };
var person2 = { name: "Марія", age: 25 };

function checkEmail(person) {
    // Ваш код тут:
    if (person.email) {
        return "Email: " + person.email;
    } else {
        person.email = "не вказано";
        return "Email не вказано, додано значення за замовчуванням";
    }
}

console.log(checkEmail(person1));
console.log(checkEmail(person2));
console.log(person2);


// ============================================================
// Завдання 9
// ============================================================
/**
 Є масив рядків. Напиши функцію, яка групує слова за їхньою довжиною
 і повертає об'єкт, де ключ — довжина слова, значення — масив слів із такою довжиною.

 Очікуваний результат:
 groupByLength(["cat", "dog", "elephant", "rat", "ox", "emu"])
   => { 2: ["ox"], 3: ["cat", "dog", "rat", "emu"], 8: ["elephant"] }
 */

function groupByLength(words) {
    // Ваш код тут:
    let result = {};
    for (let word of words) {
        let length = word.length;
        if (!result[length]) {
            result[length] = [];
        }
        result[length].push(word);
}
return result;
}

console.log(groupByLength(["cat", "dog", "elephant", "rat", "ox", "emu"]));


// ============================================================
// Завдання 10 (підвищена складність ⭐)
// ============================================================
/**
 Є масив об'єктів — замовлення інтернет-магазину.
 Кожне замовлення містить: id, customer (ім'я покупця), items (масив товарів),
 де кожен товар має name і price.

 Напиши функцію getOrderReport(orders), яка повертає масив об'єктів із такими полями:
   - customer   — ім'я покупця
   - totalPrice — загальна сума замовлення
   - itemCount  — кількість товарів у замовленні
   - mostExpensive — назва найдорожчого товару

 Відсортуй результат за totalPrice від найбільшої до найменшої.

 Очікуваний результат:
 [
   { customer: "Оксана", totalPrice: 1350, itemCount: 3, mostExpensive: "Клавіатура" },
   { customer: "Богдан", totalPrice: 200,  itemCount: 2, mostExpensive: "Мишка" },
   { customer: "Іванка", totalPrice: 50,   itemCount: 1, mostExpensive: "Кабель USB" }
 ]
 */

var orders = [
    {
        id: 1,
        customer: "Богдан",
        items: [
            { name: "Мишка",     price: 150 },
            { name: "Кабель USB", price: 50 }
        ]
    },
    {
        id: 2,
        customer: "Оксана",
        items: [
            { name: "Клавіатура", price: 800 },
            { name: "Мишка",      price: 300 },
            { name: "Килимок",    price: 250 }
        ]
    },
    {
        id: 3,
        customer: "Іванка",
        items: [
            { name: "Кабель USB", price: 50 }
        ]
    }
];

function getOrderReport(orders) {
    // Ваш код тут:
    let result = [];
    for (let order of orders) {
        let totalPrice = 0;
        for (let item of order.items) {
            totalPrice += item.price;
        }
        let itemCount = order.items.length;
        let mostExpensiveItem = order.items[0];    
        for (let item of order.items) {
        if (item.price > mostExpensiveItem.price) {
            mostExpensiveItem = item;
        }
    }
    let report = {
        customer: order.customer,
        totalPrice: totalPrice,
        itemCount: itemCount,
        mostExpensive: mostExpensiveItem.name
    };
    result.push(report);
}
result.sort(function(a, b) {
    return b.totalPrice - a.totalPrice;
    });
return result;
}

console.log(getOrderReport(orders));