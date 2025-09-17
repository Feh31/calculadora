const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = null;
let firstOperand = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number') || value === '.') {
            handleNumber(value);
        } else if (button.classList.contains('operator')) {
            handleOperator(value);
        } else if (button.classList.contains('clear')) {
            clearCalculator();
        } else if (button.classList.contains('equals')) {
            calculate();
        }
        updateDisplay();
    });
});

function handleNumber(number) {
    if (currentInput.includes('.') && number === '.') {
        return; // Impede múltiplos pontos
    }
    currentInput += number;
}

function handleOperator(op) {
    if (firstOperand === null) {
        firstOperand = parseFloat(currentInput);
        operator = op;
        currentInput = '';
    } else {
        calculate();
        operator = op;
    }
}

function clearCalculator() {
    currentInput = '';
    operator = null;
    firstOperand = null;
}

function calculate() {
    if (operator === null || currentInput === '') {
        return;
    }

    const secondOperand = parseFloat(currentInput);
    let result = 0;

    switch (operator) {
        case '+':
            result = firstOperand + secondOperand;
            break;
        case '-':
            result = firstOperand - secondOperand;
            break;
        case '*':
            result = firstOperand * secondOperand;
            break;
        case '/':
            result = firstOperand / secondOperand;
            break;
    }

    currentInput = result.toString();
    firstOperand = result;
    operator = null;
}

function updateDisplay() {
    display.value = currentInput || '0';
}

updateDisplay();