"use strict"
/**
 ІМПОРТИ ТА ЕКСПОРТИ В JAVASCRIPT (ES Modules)

 До ES6 у JavaScript не було вбудованої системи модулів.
 Весь код писався в одному файлі або підключався через <script> тег.
 ES6 (2015) ввів офіційну систему — ES Modules (ESM).

 Навіщо модулі?
   - Розбити великий код на логічні частини
   - Уникнути "забруднення" глобальної області видимості
   - Повторне використання коду між файлами
   - Явні залежності (видно, звідки що беремо)

 ВАЖЛИВО: щоб використовувати ES Modules у браузері — додати type="module":
   <script type="module" src="main.js"></script>

 У Node.js: або .mjs розширення, або "type": "module" у package.json

 Теми:
   1. Named Export / Named Import
   2. Default Export / Default Import
   3. Перейменування при імпорті/експорті (as)
   4. Імпорт всього (namespace import)
   5. Re-export
   6. Динамічний імпорт
   7. CommonJS (require/module.exports) — старий стиль
 */


// ============================================================
// 1. NAMED EXPORT (Іменований експорт)
// ============================================================
/**
 Named export — явний експорт конкретних значень з модуля.
 В одному файлі може бути скільки завгодно named exports.
 При імпорті ім'я повинно точно збігатися (або використати "as").
 */

// ---- файл: mathUtils.js ----
/*export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}*/

// ---- файл: main.js ----
// Імпортуємо тільки те, що потрібно — фігурні дужки обов'язкові!
/*import { add, subtract } from './mathUtils.js';

console.log(add(5, 3));      // 8
console.log(subtract(5, 3)); // 2*/

// Можна також оголосити спочатку, а потім експортувати одним блоком
// ---- файл: stringUtils.js ----
/*function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverse(str) {
    return str.split('').reverse().join('');
}

function countWords(str) {
    return str.trim().split(/\s+/).length;
}

export { capitalize, reverse, countWords }; // експорт одним блоком наприкінці*/


// ============================================================
// 2. DEFAULT EXPORT (Експорт за замовчуванням)
// ============================================================
/**
 Default export — головний "продукт" файлу.
 В одному файлі може бути ТІЛЬКИ ОДИН default export.
 При імпорті можна дати будь-яке ім'я (без фігурних дужок).
 */

// ---- файл: User.js ----
/*class User {
    constructor(name, email) {
        this.name  = name;
        this.email = email;
    }

    greet() {
        return `Привіт, я ${this.name}!`;
    }
}

export default User;*/

// ---- файл: main.js ----
/*import User from './User.js'; // ім'я обираємо самі, дужок немає

var user = new User("Іван", "ivan@test.com");
console.log(user.greet());*/

// Ще один варіант — функція як default export
// ---- файл: formatDate.js ----
/*export default function formatDate(date) {
    return date.toLocaleDateString('uk-UA');
}*/

// ---- файл: main.js ----
/*import formatDate from './formatDate.js';
console.log(formatDate(new Date())); // 26.04.2026*/


// ============================================================
// 3. ПЕРЕЙМЕНУВАННЯ — ключове слово "as"
// ============================================================
/**
 "as" дозволяє змінити ім'я при імпорті або експорті.
 Корисно, якщо є конфлікт імен або ім'я занадто довге/незручне.
 */

// Перейменування при ІМПОРТІ
/*import { add as sum, multiply as mult } from './mathUtils.js';

console.log(sum(2, 3));  // 5
console.log(mult(2, 3)); // 6*/

// Перейменування при ЕКСПОРТІ
// ---- файл: helpers.js ----
/*function myVeryLongFunctionName(x) { return x * 2; }

export { myVeryLongFunctionName as double };*/

// ---- файл: main.js ----
/*import { double } from './helpers.js';
console.log(double(5)); // 10*/


// ============================================================
// 4. NAMESPACE IMPORT — імпорт всього модуля
// ============================================================
/**
 import * as alias — імпортує всі named exports в один об'єкт.
 Зручно, коли потрібно багато речей з одного модуля.
 */

/*import * as Math from './mathUtils.js';

console.log(Math.PI);          // 3.14159
console.log(Math.add(10, 5));  // 15
console.log(Math.subtract(10, 5)); // 5*/


// ============================================================
// 5. ПОЄДНАННЯ default та named exports
// ============================================================
/**
 В одному файлі можна мати і default, і named exports.
 При імпорті — default без дужок, named — у дужках.
 */

// ---- файл: api.js ----
/*export const BASE_URL = "https://api.example.com";
export const TIMEOUT  = 5000;

export function buildUrl(endpoint) {
    return BASE_URL + endpoint;
}

export default async function fetchData(url) {
    const response = await fetch(url);
    return response.json();
}*/

// ---- файл: main.js ----
/*import fetchData, { BASE_URL, TIMEOUT, buildUrl } from './api.js';

console.log(BASE_URL);              // https://api.example.com
console.log(buildUrl('/users'));    // https://api.example.com/users
fetchData(buildUrl('/users')).then(console.log);*/


// ============================================================
// 6. RE-EXPORT (Реекспорт)
// ============================================================
/**
 Re-export — дозволяє "прокидати" експорти через інший файл.
 Зручно для організації індексних файлів (index.js),
 де зводяться всі публічні API модуля.
 */

// ---- файл: utils/index.js ----
/*export { add, subtract, multiply } from './mathUtils.js';
export { capitalize, reverse }       from './stringUtils.js';
export { default as User }           from './User.js';*/
// тепер інші файли імпортують все з одного місця:

// ---- файл: main.js ----
/*import { add, capitalize, User } from './utils/index.js';
// замість трьох окремих імпортів*/


// ============================================================
// 7. ДИНАМІЧНИЙ ІМПОРТ — import()
// ============================================================
/**
 import() — функція, яка повертає Promise.
 Завантажує модуль ліниво (тільки коли потрібен).
 Корисно для:
   - Code splitting (поділ бандлу)
   - Умовне завантаження (якщо користувач авторизований — завантажити адмін-модуль)
   - Зменшення початкового часу завантаження сторінки
 */

/*async function loadAdminPanel() {
    if (userIsAdmin) {
        const { AdminPanel } = await import('./AdminPanel.js');
        var panel = new AdminPanel();
        panel.render();
    }
}*/

// Або через .then()
/*import('./mathUtils.js')
    .then(function(module) {
        console.log(module.add(2, 3)); // 5
    });*/


// ============================================================
// 8. CommonJS — старий стиль (Node.js)
// ============================================================
/**
 До ES Modules у Node.js використовувався CommonJS.
 Досі широко зустрічається в старих проектах та бібліотеках.

 Відмінності від ES Modules:
   - require() замість import
   - module.exports замість export
   - Синхронне завантаження (немає динамічного import())
   - Немає tree shaking
 */

// ---- файл: mathUtils.js (CommonJS) ----
/*function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }

module.exports = { add, subtract };
// або окремо:
// module.exports.add = add;*/

// ---- файл: main.js (CommonJS) ----
/*const { add, subtract } = require('./mathUtils');
console.log(add(5, 3)); // 8*/

// Default-подібний експорт у CommonJS
// ---- файл: User.js ----
/*class User {
    constructor(name) { this.name = name; }
}
module.exports = User; // одне значення*/

// ---- файл: main.js ----
/*const User = require('./User');
var u = new User("Іван");*/


// ============================================================
// ПІДСУМОК: ES Modules vs CommonJS
// ============================================================
/**
 ES Modules (import/export):
   + Статичний аналіз → tree shaking (видалення невикористаного коду)
   + Підтримка браузерів нативно
   + Динамічний import() асинхронний
   + Стандарт мови
   - Потрібен type="module" або .mjs

 CommonJS (require/module.exports):
   + Простота, всюди підтримується в Node.js
   + Динамічний require() (умовний, всередині функцій)
   - Синхронне завантаження
   - Немає tree shaking
   - Не працює в браузері без бандлера

 Рекомендація: для нових проектів — ES Modules.
 */