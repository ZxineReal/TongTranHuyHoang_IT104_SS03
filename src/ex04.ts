let numberString: string = "2";
let number: number = 2;

console.log(numberString == number); // true
console.log(numberString === number); // false

// Với dòng 4 (so sánh lỏng) sẽ tự động ép kiểu trước khi so sánh nên kết quả sẽ là true
// Vói dòng 5 (so sánh chặt), chương trình sẽ so sánh cả kiểu dữ liệu nên kết quả trả về là false
