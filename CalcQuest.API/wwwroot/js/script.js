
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


async function calculate() {

    if (operator === null || firstOperand === null) {
        return;
    }

    const secondOperand = Number(currentInput);

    // SELECT API ENDPOINT
    const endpoints = {
        "+": "add",
        "-": "subtract",
        "*": "multiply",
        "/": "divide"
    };

    const endpoint = endpoints[operator];

    if (!endpoint) {
        return;
    }

    // CREATE API URL
    const url = `/api/calculator/${endpoint}?a=${encodeURIComponent(firstOperand)}&b=${encodeURIComponent(secondOperand)}`;

    try {

        // SEND REQUEST TO C# BACKEND
        const response = await fetch(url);

        // HANDLE ERRORS
        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(errorMessage);
        }

        // READ API RESPONSE
        const result = await response.json();

        // ROUND RESULT
        const roundedResult = Number(result.toPrecision(12));

        // SAVE CALCULATION HISTORY
        await saveCalculation(
            firstOperand,
            secondOperand,
            operator,
            roundedResult
        );

        // UPDATE CALCULATOR
        currentInput = String(roundedResult);

        firstOperand = null;
        operator = null;
        waitingForSecondOperand = true;

        updateDisplay();

    }
    catch (error) {

        currentInput = error.message || "Something went wrong";

        firstOperand = null;
        operator = null;
        waitingForSecondOperand = true;

        updateDisplay();

    }
}


async function saveCalculation(a, b, operator, result) {

    try {
        const response = await fetch("/api/CalculationHistory", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                firstOperand: a,
                secondOperand: b,
                operator: operator,
                result: result
            })
        });

        if (!response.ok) {
            throw new Error("Failed to save calculation history.");
        }

        console.log("Calculation saved successfully.");
    }
    catch (error) {
        console.error("History error:", error);
    }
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
