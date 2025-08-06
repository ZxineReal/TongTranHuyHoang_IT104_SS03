const filterStr = (str: string) : string => {
    let newStr = "";
    for (let index = 0; index < str.length; index++) {
        const element = str[index];
        if(!newStr.includes(element)) {
            newStr += element;
        }
    }
    return newStr;
}
const str = "banana";
const newString = filterStr(str);
console.log(newString);
