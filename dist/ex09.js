const firstInput = document.getElementById("firstNumber");
const secondInput = document.getElementById("secondNumber");
const resultInput = document.getElementById("result");
const isValid = (value) => !isNaN(Number(value));
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => b !== 0 ? a / b : "Không chia được cho 0";
const power = (a, b) => Math.pow(a, b);
const sqrt = (a, b) => Math.pow(a, 1 / b);
const factorial = (n) => {
    if (!Number.isInteger(n) || n < 0)
        return "Không hợp lệ";
    let res = 1;
    for (let i = 2; i <= n; i++)
        res *= i;
    return res;
};
const calculate = (operator) => {
    const val1 = firstInput.value;
    const val2 = secondInput.value;
    if (!isValid(val1)) {
        resultInput.value = "Số 1 không hợp lệ";
        return;
    }
    const a = Number(val1);
    const b = Number(val2);
    let result = "";
    switch (operator) {
        case "+":
            result = isValid(val2) ? add(a, b) : "Số 2 không hợp lệ";
            break;
        case "-":
            result = isValid(val2) ? subtract(a, b) : "Số 2 không hợp lệ";
            break;
        case "*":
            result = isValid(val2) ? multiply(a, b) : "Số 2 không hợp lệ";
            break;
        case "/":
            result = isValid(val2) ? divide(a, b) : "Số 2 không hợp lệ";
            break;
        case "^":
            result = isValid(val2) ? power(a, b) : "Số 2 không hợp lệ";
            break;
        case "√":
            result = isValid(val2) ? sqrt(a, b) : "Số 2 không hợp lệ";
            break;
        case "!":
            result = factorial(a);
            break;
        default:
            result = "Phép toán không hợp lệ";
    }
    resultInput.value = result.toString();
};
window.calculate = calculate;
export {};
//# sourceMappingURL=ex09.js.map