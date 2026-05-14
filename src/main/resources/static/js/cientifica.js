function setDigito(digito) {
    let display = document.getElementById('display');
    if (display.value == 0 || display.value === '0') {
        display.value = digito;
    } else {
        display.value += digito;
    }
}

function setOperador(operador) {
    let display = document.getElementById('display');
    let actual = display.value;
    let ultimo = actual.slice(-1);
    const basicos = ['+', '-', '*', '/', '.', 'x'];

    if (operador === 'Log') {
        display.value = parseFloat(Math.log(eval(actual)).toFixed(10));
    }
    else if (operador === '^') {
        let base = eval(actual);
        let exponente = prompt("Ingrese el exponente:");
        if (exponente !== null) {
            display.value = parseFloat(Math.pow(base, exponente).toFixed(10));
        }
    }
    else if (operador === 'raiz') {
        display.value = parseFloat(Math.sqrt(eval(actual)).toFixed(10));
    }
    else if (operador === '-') {
        if (ultimo !== '-') {
            display.value += operador;
        }
    }
    else if (operador === '+') {
        if (actual !== "" && !basicos.includes(ultimo)) {
            display.value += operador;
        }
    }
    else if (operador === '*') {
        if (actual !== "" && !basicos.includes(ultimo)) {
            display.value += operador;
        }
    }
    else if (operador === '.') {
        if (ultimo !== '.') {
            display.value += operador;
        }
    }
    else if (operador === '/') {
        if (actual !== "" && !basicos.includes(ultimo)) {
            display.value += operador;
        }
    }
}

function borrar() {
    let display = document.getElementById('display');
    display.value = '0';
}

function obtenerResultado() {
    let display = document.getElementById('display');
    try {
        display.value = parseFloat(parseFloat(eval(display.value)).toFixed(10));
    } catch (e) {
        display.value = 'Error';
    }
}
