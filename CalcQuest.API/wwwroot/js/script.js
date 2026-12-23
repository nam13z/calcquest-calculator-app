
// GET HTML ELEMENTS

const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

// CALCULATOR VARIABLES

let currentInput = "0";
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;


// UPDATE DISPLAY

function updateDisplay() {
    display.textContent = currentInput;
}


// HANDLE NUMBER INPUT

function inputDigit(digit) {

    if (waitingForSecondOperand) {
        currentInput = digit;
        waitingForSecondOperand = false;
    }
    else if (currentInput === "0") {
        currentInput = digit;
    }
    else {
        currentInput += digit;
    }

    updateDisplay();
}


// HANDLE DECIMAL INPUT

function inputDecimal() {

    if (waitingForSecondOperand) {
        currentInput = "0.";
        waitingForSecondOperand = false;
    }
    else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}


// HANDLE OPERATORS

function handleOperator(nextOperator) {

    const inputValue = Number(currentInput);

    if (operator && !waitingForSecondOperand) {
        calculate();
    }

    firstOperand = Number(currentInput);
    operator = nextOperator;

    waitingForSecondOperand = true;
}


// PERFORM CALCULATION

function calculate() {

    if (operator === null || firstOperand === null) {
        return;
    }

    const secondOperand = Number(currentInput);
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
                currentInput = "Cannot divide by zero";
                firstOperand = null;
                operator = null;
                waitingForSecondOperand = true;

                updateDisplay();
                return;
            }

            result = firstOperand / secondOperand;
            break;
    }

    currentInput = String(Number(result.toPrecision(12)));

    firstOperand = null;
    operator = null;
    waitingForSecondOperand = true;

    updateDisplay();
}


// CLEAR CALCULATOR

function clearCalculator() {

    currentInput = "0";
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;

    updateDisplay();
}


// DELETE LAST DIGIT

function backspace() {

    if (waitingForSecondOperand) {
        return;
    }

    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    }
    else {
        currentInput = "0";
    }

    if (currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}


// HANDLE BUTTON CLICKS

buttons.addEventListener("click", function (event) {

    const button = event.target;

    if (button.tagName !== "BUTTON") {
        return;
    }

    if (button.dataset.digit !== undefined) {
        inputDigit(button.dataset.digit);
    }

    else if (button.dataset.operator) {
        handleOperator(button.dataset.operator);
    }

    else if (button.dataset.action === "decimal") {
        inputDecimal();
    }

    else if (button.dataset.action === "calculate") {
        calculate();
    }

    else if (button.dataset.action === "clear") {
        clearCalculator();
    }

    else if (button.dataset.action === "backspace") {
        backspace();
    }

});
