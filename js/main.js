   const output = document.getElementById("output");

function showResult(text) {
    output.innerText = text;
}

// Мінімум

function checkAge() {
    let age = parseInt(prompt("Введіть свій вік:"));
    if (isNaN(age) || age < 0) {
        showResult("Некоректний вік.");
    } else if (age <= 11) {
        showResult("Ви дитина.");
    } else if (age <= 17) {
        showResult("Ви підліток.");
    } else if (age <= 59) {
        showResult("Ви дорослий.");
    } else {
        showResult("Ви пенсіонер.");
    }
}

function specialSymbol() {
    let digit = prompt("Введіть число від 0 до 9:");
    const symbols = [")", "!", "@", "#", "$", "%", "^", "&", "*", "("];
    if (digit >= 0 && digit <= 9) {
        showResult(`Спецсимвол: ${symbols[digit]}`);
    } else {
        showResult("Це не число від 0 до 9.");
    }
}

function sumRange() {
    let start = parseInt(prompt("Початок діапазону:"));
    let end = parseInt(prompt("Кінець діапазону:"));
    let sum = 0;
    for (let i = start; i <= end; i++) sum += i;
    showResult(`Сума чисел від ${start} до ${end}: ${sum}`);
}

function gcd() {
    let a = parseInt(prompt("Перше число:"));
    let b = parseInt(prompt("Друге число:"));
    let originalA = a, originalB = b;
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    showResult(`НСД(${originalA}, ${originalB}) = ${a}`);
}

function divisors() {
    let num = parseInt(prompt("Введіть число:"));
    let result = [];
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) result.push(i);
    }
    showResult(`Дільники ${num}: ${result.join(", ")}`);
}

// Норма

function checkPalindrome() {
    let str = prompt("Введіть п’ятизначне число:");
    if (str.length === 5 && str === str.split('').reverse().join('')) {
        showResult(`${str} — це паліндром.`);
    } else {
        showResult(`${str} — це не паліндром.`);
    }
}

function discount() {
    let amount = parseFloat(prompt("Сума покупки:"));
    let discount = 0;
    if (amount >= 500) discount = 0.07;
    else if (amount >= 300) discount = 0.05;
    else if (amount >= 200) discount = 0.03;

    let finalPrice = amount - (amount * discount);
    showResult(`Сума до оплати: ${finalPrice.toFixed(2)} грн (знижка ${discount * 100}%)`);
}

function numberStats() {
    let pos = 0, neg = 0, zero = 0, even = 0, odd = 0;
    for (let i = 0; i < 10; i++) {
        let num = parseFloat(prompt(`Введіть число ${i + 1}:`));
        if (num > 0) pos++;
        else if (num < 0) neg++;
        else zero++;

        if (num % 2 === 0) even++;
        else odd++;
    }
    showResult(`Додатні: ${pos}\nВід’ємні: ${neg}\nНулі: ${zero}\nПарні: ${even}\nНепарні: ${odd}`);
}

function weekDays() {
    const days = ["Понеділок", "Вівторок", "Середа", "Четвер", "П’ятниця", "Субота", "Неділя"];
    let index = 0;
    function nextDay() {
        if (confirm(`${days[index]}. Хочеш побачити наступний день?`)) {
            index = (index + 1) % days.length;
            nextDay();
        } else {
            showResult("Цикл завершено.");
        }
    }
    nextDay();
}
