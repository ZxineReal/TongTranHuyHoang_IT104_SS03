const firstName : string = "john";
const lastName : string = "doe";

let upperCase = (str : string) : string  => {
    let newStr = str.charAt(0).toUpperCase() + str.slice(1);
    return newStr;
}

let fullName = upperCase(firstName) + " " + upperCase(lastName);
console.log(fullName);
