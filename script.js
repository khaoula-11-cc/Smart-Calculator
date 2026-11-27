const screen = document.getElementById("screen");
const historyDisplay = document.getElementById("history");
const themeBtn = document.getElementById("themeBtn");

let currentInput = "0";
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateScreen() {
    screen.textContent = currentInput;
}

function inputNumber(number) {
    if (waitingForSecondOperand) {
        currentInput = number;
        waitingForSecondOperand = false;
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateScreen();
}

function inputOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    if (operator && !waitingForSecondOperand) {
        calculate();
    } else {
        firstOperand = inputValue;
    }

    operator = nextOperator;
    waitingForSecondOperand = true;
    historyDisplay.textContent = firstOperand + " " + operator;
}

function calculate() {
    if (operator === null || firstOperand === null) return;

    const secondOperand = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstOperand + secondOperand;
            break;

        case "-":
            result = firstOperand - secondOperand;
            break;

        case "*":
            result = firstOperand * secondOperand;
            break;

        case "/":
            if (secondOperand === 0) {
                currentInput = "Error";
                resetCalculation();
                updateScreen();
                return;
            }
            result = firstOperand / secondOperand;
            break;

        default:
            return;
    }

    historyDisplay.textContent =
        firstOperand + " " + operator + " " + secondOperand + " =";

    currentInput = String(Number(result.toPrecision(12)));
    resetCalculation();
    updateScreen();
}

function resetCalculation() {
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
}

function clearCalculator() {
    currentInput = "0";
    historyDisplay.textContent = "";
    resetCalculation();
    updateScreen();
}

function deleteLast() {
    if (waitingForSecondOperand) return;

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    updateScreen();
}

function percentage() {
    currentInput = String(parseFloat(currentInput) / 100);
    updateScreen();
}

function squareRoot() {
    const number = parseFloat(currentInput);

    if (number < 0) {
        currentInput = "Error";
    } else {
        historyDisplay.textContent = "√" + currentInput;
        currentInput = String(Math.sqrt(number));
    }

    resetCalculation();
    updateScreen();
}

function inputDecimal() {
    if (waitingForSecondOperand) {
        currentInput = "0.";
        waitingForSecondOperand = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateScreen();
}

// Gestion des boutons
document.querySelector(".buttons").addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.number !== undefined) {
        const number = button.dataset.number;

        if (number === ".") {
            inputDecimal();
        } else {
            inputNumber(number);
        }
    }

    if (button.dataset.operator) {
        inputOperator(button.dataset.operator);
    }

    switch (button.dataset.action) {
        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteLast();
            break;

        case "percent":
            percentage();
            break;

        case "sqrt":
            squareRoot();
            break;

        case "calculate":
            calculate();
            break;
    }
});

// Mode sombre et clair
themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("light");

    themeBtn.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀️";
});

// Utilisation du clavier
document.addEventListener("keydown", function(event) {
    if (/^[0-9]$/.test(event.key)) {
        inputNumber(event.key);
    } else if (event.key === ".") {
        inputDecimal();
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        inputOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    } else if (event.key === "Escape") {
        clearCalculator();
    } else if (event.key === "%") {
        percentage();
    }
});

updateScreen();
