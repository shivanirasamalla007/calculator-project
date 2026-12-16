
const display = document.getElementById("display");

const historyList = document.getElementById("historyList");
const clearHistoryButton = document.getElementById("clearHistory");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

// Load history from localStorage
let calculationHistory = JSON.parse(
    localStorage.getItem("calculationHistory")
) || [];

// Display history
function displayHistory() {
    historyList.innerHTML = "";

    if (calculationHistory.length === 0) {
        historyList.innerHTML = "<li>No calculations yet</li>";
        return;
    }

    calculationHistory.forEach(function(item) {
        const li = document.createElement("li");
        li.textContent = item;
        historyList.appendChild(li);
    });
}

// Add calculation to history
function addToHistory(expression) {
    calculationHistory.unshift(expression);

    localStorage.setItem(
        "calculationHistory",
        JSON.stringify(calculationHistory)
    );

    displayHistory();
}

// Calculator button events
document.querySelector(".buttons").addEventListener("click", function(event) {

    const button = event.target;

    if (button.dataset.number !== undefined) {

        const number = button.dataset.number;

        if (waitingForSecondNumber) {
            display.value = number === "." ? "0." : number;
            waitingForSecondNumber = false;

        } else if (number === "." && display.value.includes(".")) {
            return;

        } else {
            display.value =
                display.value === "0" && number !== "."
                ? number
                : display.value + number;
        }
    }

    // Operators
    if (button.dataset.operator) {

        firstNumber = Number(display.value);
        operator = button.dataset.operator;
        waitingForSecondNumber = true;
    }

    // Calculate result
    if (button.dataset.action === "calculate") {

        if (operator === null || firstNumber === null) return;

        const secondNumber = Number(display.value);
        let result;

        switch (operator) {

            case "+":
                result = firstNumber + secondNumber;
                break;

            case "-":
                result = firstNumber - secondNumber;
                break;

            case "*":
                result = firstNumber * secondNumber;
                break;

            case "/":
                result = secondNumber === 0
                    ? "Cannot divide by zero"
                    : firstNumber / secondNumber;
                break;
        }

        // Save successful calculation
        if (typeof result === "number") {

            result = Number(result.toFixed(10));

            const operatorSymbol = {
                "+": "+",
                "-": "-",
                "*": "×",
                "/": "÷"
            };

            const expression =
                `${firstNumber} ${operatorSymbol[operator]} ${secondNumber} = ${result}`;

            addToHistory(expression);
        }

        display.value = result;

        firstNumber = null;
        operator = null;
        waitingForSecondNumber = true;
    }

    // Clear calculator
    if (button.dataset.action === "clear") {

        display.value = "0";
        firstNumber = null;
        operator = null;
        waitingForSecondNumber = false;
    }

    // Delete last digit
    if (button.dataset.action === "delete") {

        if (!waitingForSecondNumber) {
            display.value = display.value.length > 1
                ? display.value.slice(0, -1)
                : "0";
        }
    }

});

// Clear History button
clearHistoryButton.addEventListener("click", function() {

    calculationHistory = [];

    localStorage.removeItem("calculationHistory");

    displayHistory();
});

// Keyboard support
document.addEventListener("keydown", function(event) {

    const numberButton = document.querySelector(
        `[data-number="${event.key}"]`
    );

    if (numberButton) {
        numberButton.click();
        return;
    }

    const operatorButton = document.querySelector(
        `[data-operator="${event.key}"]`
    );

    if (operatorButton) {
        operatorButton.click();
        return;
    }

    if (event.key === "Enter" || event.key === "=") {
        document.querySelector('[data-action="calculate"]').click();
    }

    if (event.key === "Backspace") {
        document.querySelector('[data-action="delete"]').click();
    }

    if (event.key === "Escape") {
        document.querySelector('[data-action="clear"]').click();
    }
});

// Show saved history when page loads
displayHistory();
