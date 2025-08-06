const firstInput = document.getElementById("firstNumber") as HTMLInputElement;
const secondInput = document.getElementById("secondNumber") as HTMLInputElement;
const resultInput = document.getElementById("result") as HTMLInputElement;

const isValid = (value: string): boolean => !isNaN(Number(value));

const add = (a: number, b: number): number => a + b;
const subtract = (a: number, b: number): number => a - b;
const multiply = (a: number, b: number): number => a * b;
const divide = (a: number, b: number): number | string =>
  b !== 0 ? a / b : "Không chia được cho 0";
const power = (a: number, b: number): number => Math.pow(a, b);
const sqrt = (a: number, b: number): number => Math.pow(a, 1 / b);

const factorial = (n: number): number | string => {
  if (!Number.isInteger(n) || n < 0) return "Không hợp lệ";
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
};

const calculate = (operator: string): void => {
  const val1 = firstInput.value;
  const val2 = secondInput.value;

  if (!isValid(val1)) {
    resultInput.value = "Số 1 không hợp lệ";
    return;
  }

  const a = Number(val1);
  const b = Number(val2);
  let result: number | string = "";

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

(window as any).calculate = calculate;
