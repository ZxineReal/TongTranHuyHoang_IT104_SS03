const firstName = "john";
const lastName = "doe";
let upperCase = (str) => {
    let newStr = str.charAt(0).toUpperCase() + str.slice(1);
    return newStr;
};
let fullName = upperCase(firstName) + " " + upperCase(lastName);
console.log(fullName);
export {};
//# sourceMappingURL=ex05.js.map