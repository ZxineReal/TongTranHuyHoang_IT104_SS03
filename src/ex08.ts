const isValid = (varlue : number | string) : boolean => {
    return !isNaN(Number(varlue));
}

const add = (number1 : number | string, number2 : number | string) : number | string => {
    if(isValid(number1) && isValid(number2)) {
        return Number(number1) + Number(number2);
    } else {
        return "Tham số nhập vào không hợp lệ!";
    }
}

const sub = (number1 : number | string, number2 : number | string) : number | string => {
    if(isValid(number1) && isValid(number2)) {
        return Number(number1) - Number(number2);
    } else {
        return "Tham số nhập vào không hợp lệ!";
    }
}

const mul = (number1 : number | string, number2 : number | string) : number | string => {
    if(isValid(number1) && isValid(number2)) {
        return Number(number1) * Number(number2);
    } else {
        return "Tham số nhập vào không hợp lệ!";
    }
}

const div = (number1 : number | string, number2 : number | string) : number | string => {
    if(isValid(number1) && isValid(number2) && number2 !== 0) {
        return Number(number1) / Number(number2);
    } else {
        return "Tham số nhập vào không hợp lệ!";
    }
}

console.log(add(1, "2"));
console.log(sub(1, "2"));
console.log(div(1, "2"));
console.log(mul(1, "2"));

