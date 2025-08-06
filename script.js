let current = "";
let previous = "";
let operator = null;

function display(num) {
    current += num;
    updateScreen();
}

function setOperator(op) {
    if (current === "") return;
    operator = op;
    previous = current;
    current = "";
}

function calculate() {
    if (operator === null || current === "" || previous === "") return;

    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;

    switch (operator) {
        case '+':
            result = add(a, b);
            break;
        case '-':
            result = subtract(a, b);
            break;
        case '*':
            result = multiply(a, b);
            break;
        case '/':
            result = divide(a, b);
            break;
    }

    current = result.toString();
    operator = null;
    previous = "";
    updateScreen();
}

function clearScreen() {
    current = "";
    previous = "";
    operator = null;
    updateScreen();
}

function appendDot() {
    if (!current.includes(".")) {
        current += ".";
        updateScreen();
    }
}

function updateScreen() {
    document.getElementById("screen").innerText = current || "0";
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        alert("Cannot divide by zero!");
        return 0;
    }
    return a / b;
}


function toggleSign() {
    if (current) {
        current = (parseFloat(current) * -1).toString();
        updateScreen();
    }
}

function percentage() {
    if (current) {
        current = (parseFloat(current) / 100).toString();
        updateScreen();
    }
}


// Event listeners for buttons
document.addEventListener('keydown', function (event) {
    const key = event.key;

    // Números
    if (!isNaN(key)) {
        display(key);
        return;
    }

    // Operadores
    if (['+', '-', '*', '/'].includes(key)) {
        setOperator(key);
        return;
    }

    // Ponto decimal
    if (key === '.') {
        appendDot();
        return;
    }

    // Enter ou igual
    if (key === 'Enter' || key === '=') {
        event.preventDefault(); // evita comportamento padrão
        calculate();
        return;
    }

    // Limpar (tecla Escape ou c/C)
    if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearScreen();
        return;
    }

    // Backspace (remove último dígito)
    if (key === 'Backspace') {
        current = current.slice(0, -1);
        updateScreen();
        return;
    }

    // Porcentagem (%)
    if (key === '%') {
        percentage();
        return;
    }

    // Inverter sinal (+/- com tecla 's')
    if (key.toLowerCase() === 's') {
        toggleSign();
        return;
    }
});

