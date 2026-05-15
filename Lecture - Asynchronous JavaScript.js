"use strict"
/**
 АСИНХРОННІСТЬ У JAVASCRIPT

 JavaScript — однопотокова мова. Це означає, що код виконується послідовно,
 рядок за рядком. Але що відбувається, коли нам потрібно зробити щось,
 що займає час? (запит до сервера, читання файлу, таймер...)

 Відповідь — Асинхронне програмування.

 Теми лекції:
   1. Синхронний vs Асинхронний код
   2. Call Stack, Web APIs, Event Loop, Callback Queue
   3. Callbacks
   4. Callback Hell (і чому це проблема)
   5. Promise
   6. Promise chaining
   7. Promise.all / Promise.race / Promise.allSettled
   8. async / await
   9. Обробка помилок (try/catch)
 */


// ============================================================
// 1. СИНХРОННИЙ vs АСИНХРОННИЙ КОД
// ============================================================

// Синхронний код — виконується по черзі, кожен рядок чекає попереднього
/*console.log("Крок 1");
console.log("Крок 2");
console.log("Крок 3");*/
// Результат завжди: Крок 1 → Крок 2 → Крок 3

// Асинхронний код — деякі операції "відкладаються" і виконуються пізніше
/*console.log("Крок 1");
setTimeout(function() {
    console.log("Крок 2 (асинхронний)");
}, 1000);
console.log("Крок 3");*/
// Результат: Крок 1 → Крок 3 → Крок 2 (через 1 секунду!)
// Важливо: setTimeout з 0мс все одно асинхронний!

/*console.log("Крок 1");
setTimeout(function() {
    console.log("Крок 2 (затримка 0мс)");
}, 0);
console.log("Крок 3");*/
// Результат: Крок 1 → Крок 3 → Крок 2
// Це через Event Loop — асинхронний код завжди після синхронного


// ============================================================
// 2. ЯК ЦЕ ПРАЦЮЄ: Event Loop
// ============================================================
/**
 Call Stack (Стек викликів) — місце, де виконуються функції, одна за одною.
 Web APIs           — браузерне середовище бере "важкі" завдання (setTimeout, fetch...)
 Callback Queue     — черга колбеків, що очікують виконання
 Event Loop         — постійно перевіряє: чи порожній Call Stack?
                      Якщо так — бере наступний колбек із черги.

 Схема:
 [Call Stack] ←── Event Loop ←── [Callback Queue] ←── [Web APIs]
 */

// Цей простий приклад демонструє весь цикл:
/*function first() { console.log("first"); }
function second() { console.log("second"); }
function third() { console.log("third"); }

first();
setTimeout(second, 0); // іде у Web APIs, потім у Callback Queue
third();*/
// Порядок: first → third → second


// ============================================================
// 3. CALLBACKS (Функції зворотного виклику)
// ============================================================
/**
 Callback — це функція, яку ми передаємо в іншу функцію як аргумент,
 щоб вона викликала її пізніше (зазвичай після завершення якоїсь операції).
 */

// Найпростіший приклад — ми вже знаємо цей патерн!
/*var numbers = [1, 2, 3];
numbers.forEach(function(n) {
    console.log(n * 2); // ця функція — це і є callback
});*/

// Симуляція отримання даних із сервера
/*function getUserFromServer(userId, callback) {
    console.log("Відправляємо запит на сервер...");
    setTimeout(function() {
        var user = { id: userId, name: "Іван Петренко", role: "admin" };
        callback(user); // викликаємо callback коли дані "прийшли"
    }, 2000);
}

getUserFromServer(42, function(user) {
    console.log("Отримали користувача:", user.name);
});*/


// ============================================================
// 4. CALLBACK HELL (Пекло колбеків)
// ============================================================
/**
 Проблема виникає, коли одна асинхронна операція залежить від результату іншої.
 Колбеки вкладаються один в одного — код стає нечитабельним.
 Це називають "Pyramid of Doom" (Піраміда Загибелі).
 */

/*function getUser(id, cb) {
    setTimeout(function() { cb({ id: id, name: "Іван" }); }, 500);
}
function getOrders(user, cb) {
    setTimeout(function() { cb([{ orderId: 1 }, { orderId: 2 }]); }, 500);
}
function getOrderDetails(order, cb) {
    setTimeout(function() { cb({ ...order, total: 999 }); }, 500);
}

// ось вона — піраміда 😱
getUser(1, function(user) {
    console.log("Користувач:", user.name);
    getOrders(user, function(orders) {
        console.log("Замовлення:", orders);
        getOrderDetails(orders[0], function(details) {
            console.log("Деталі:", details);
            // ще глибше? ще гірше...
        });
    });
});*/

// Рішення — Promise!


// ============================================================
// 5. PROMISE
// ============================================================
/**
 Promise (Обіцянка) — об'єкт, який представляє результат асинхронної операції.
 Він може бути в одному з трьох станів:
   - pending   — очікує (операція ще виконується)
   - fulfilled — виконано успішно (є результат)
   - rejected  — виконано з помилкою (є причина)

 Синтаксис:
 new Promise(function(resolve, reject) {
     // якщо все ок:    resolve(результат)
     // якщо помилка:   reject(помилка)
 })
 */

// Простий Promise
/*var myPromise = new Promise(function(resolve, reject) {
    var success = true;
    if (success) {
        resolve("Все пройшло добре!");
    } else {
        reject("Щось пішло не так...");
    }
});

myPromise
    .then(function(result) {
        console.log("Успіх:", result);
    })
    .catch(function(error) {
        console.log("Помилка:", error);
    });*/

// Переписуємо "запит до сервера" через Promise
/*function getUserFromServer(userId) {
    return new Promise(function(resolve, reject) {
        console.log("Відправляємо запит...");
        setTimeout(function() {
            if (userId > 0) {
                resolve({ id: userId, name: "Іван Петренко" });
            } else {
                reject(new Error("Невірний ID користувача"));
            }
        }, 1500);
    });
}

getUserFromServer(42)
    .then(function(user) {
        console.log("Користувач:", user.name);
    })
    .catch(function(err) {
        console.log("Помилка:", err.message);
    });*/

// А тепер з невалідним ID
/*getUserFromServer(-1)
    .then(function(user) {
        console.log("Ніколи не виконається");
    })
    .catch(function(err) {
        console.log("Помилка:", err.message);
    });*/


// ============================================================
// 6. PROMISE CHAINING (Ланцюжок промісів)
// ============================================================
/**
 .then() завжди повертає новий Promise.
 Це дозволяє будувати ланцюжки — вирішення проблеми Callback Hell!
 */

/*function getUser(id) {
    return new Promise(function(resolve) {
        setTimeout(function() { resolve({ id: id, name: "Іван" }); }, 500);
    });
}
function getOrders(user) {
    return new Promise(function(resolve) {
        setTimeout(function() { resolve([{ orderId: 1 }, { orderId: 2 }]); }, 500);
    });
}
function getOrderDetails(order) {
    return new Promise(function(resolve) {
        setTimeout(function() { resolve({ ...order, total: 999 }); }, 500);
    });
}

// Той самий приклад, але без "піраміди" - читається як проза
getUser(1)
    .then(function(user) {
        console.log("Користувач:", user.name);
        return getOrders(user);
    })
    .then(function(orders) {
        console.log("Замовлення:", orders);
        return getOrderDetails(orders[0]);
    })
    .then(function(details) {
        console.log("Деталі:", details);
    })
    .catch(function(err) {
        console.log("Помилка на будь-якому кроці:", err.message);
    });*/
// .catch() у кінці ловить помилки з БУДЬ-ЯКОГО .then() у ланцюжку


// ============================================================
// 7. Promise.all / Promise.race / Promise.allSettled
// ============================================================

// Promise.all — виконати кілька промісів ПАРАЛЕЛЬНО, чекати всіх
// Якщо хоч один reject — одразу reject
/*var p1 = new Promise(function(resolve) { setTimeout(function() { resolve("Дані 1"); }, 1000); });
var p2 = new Promise(function(resolve) { setTimeout(function() { resolve("Дані 2"); }, 500); });
var p3 = new Promise(function(resolve) { setTimeout(function() { resolve("Дані 3"); }, 800); });

Promise.all([p1, p2, p3])
    .then(function(results) {
        console.log("Всі виконались:", results);
        // results — масив результатів у тому самому порядку
    });*/
// Не чекаємо 1000+500+800 = 2300мс, а лише 1000мс (найдовшого)

// Promise.race — виграє той, хто прийде першим
/*Promise.race([p1, p2, p3])
    .then(function(result) {
        console.log("Перший результат:", result); // "Дані 2" (500мс)
    });*/

// Promise.allSettled — чекає всіх, незалежно від помилок
/*var p4 = new Promise(function(resolve) { resolve("Успіх"); });
var p5 = new Promise(function(reject) { reject(new Error("Помилка")); });

Promise.allSettled([p4, p5])
    .then(function(results) {
        results.forEach(function(result) {
            if (result.status === "fulfilled") {
                console.log("Ок:", result.value);
            } else {
                console.log("Помилка:", result.reason.message);
            }
        });
    });*/


// ============================================================
// 8. async / await
// ============================================================
/**
 async/await — синтаксичний цукор над Promise.
 Дозволяє писати асинхронний код так, ніби він синхронний.

 Правила:
   - async перед function — функція завжди повертає Promise
   - await перед Promise — "зупиняє" виконання до отримання результату
   - await можна використовувати ТІЛЬКИ всередині async функції
 */

/*function getUser(id) {
    return new Promise(function(resolve) {
        setTimeout(function() { resolve({ id: id, name: "Іван" }); }, 500);
    });
}
function getOrders(user) {
    return new Promise(function(resolve) {
        setTimeout(function() { resolve([{ orderId: 1 }, { orderId: 2 }]); }, 500);
    });
}

async function loadUserData(userId) {
    var user   = await getUser(userId);     // чекаємо на результат
    var orders = await getOrders(user);     // потім чекаємо наступний
    console.log("Користувач:", user.name);
    console.log("Замовлення:", orders);
}

loadUserData(1);*/
// Виглядає як синхронний код, але є асинхронним — ідеально!

// async функція завжди повертає Promise:
/*async function getValue() {
    return 42;
}
getValue().then(function(v) { console.log(v); }); // 42*/


// ============================================================
// 9. ОБРОБКА ПОМИЛОК із try/catch
// ============================================================
/**
 У async/await для обробки помилок використовуємо try/catch —
 так само, як і у звичайному синхронному коді.
 */

/*function riskyOperation(shouldFail) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            if (shouldFail) {
                reject(new Error("Операція не вдалась!"));
            } else {
                resolve("Все добре");
            }
        }, 500);
    });
}

async function runSafely() {
    try {
        var result = await riskyOperation(false);
        console.log("Успіх:", result);

        var result2 = await riskyOperation(true); // ця кине помилку
        console.log("Це не виведеться");
    } catch (error) {
        console.log("Спіймали помилку:", error.message);
    } finally {
        console.log("finally виконується завжди");
    }
}

runSafely();*/


// ============================================================
// ПІДСУМОК
// ============================================================
/**
 Callbacks      → просто, але callback hell при складних сценаріях
 Promise        → вирішує callback hell, дозволяє ланцюжки
 async/await    → найчитабельніший синтаксис, побудований на Promise

 Правило вибору:
   - Простий таймер / подія → callback (setTimeout, addEventListener)
   - Один запит → .then().catch()
   - Кілька запитів по черзі → async/await
   - Кілька запитів паралельно → Promise.all + async/await
 */