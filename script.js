const display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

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

    if (button.dataset.operator) {
        firstNumber = Number(display.value);
        operator = button.dataset.operator;
        waitingForSecondNumber = true;
    }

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

        display.value = result;
        firstNumber = null;
        operator = null;
        waitingForSecondNumber = true;
    }

    if (button.dataset.action === "clear") {
        display.value = "0";
        firstNumber = null;
        operator = null;
        waitingForSecondNumber = false;
    }

    if (button.dataset.action === "delete") {
        display.value = display.value.length > 1
            ? display.value.slice(0, -1)
            : "0";
    }
});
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
    }
});