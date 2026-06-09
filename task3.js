async function calculate(a, b) {
    console.log("Завантаження калькулятора...");

    try {
        const module = await import("./calculator.js");

        const calculator = module.default;

        // перевірка ділення
        const divideResult = calculator.divide(a, b);

        console.log(`${a} + ${b} = ${calculator.add(a, b)}`);
        console.log(`${a} - ${b} = ${calculator.subtract(a, b)}`);
        console.log(`${a} * ${b} = ${calculator.multiply(a, b)}`);
        console.log(`${a} / ${b} = ${divideResult.toFixed(2)}`);

    } catch (error) {
        console.log(`Помилка: ${error.message}`);
    }

    console.log("---");
}

calculate(10, 3);
calculate(10, 0);