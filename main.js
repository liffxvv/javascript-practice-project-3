let b = +prompt("введите число")

for(let i = 1; i <= b; i++) {
    if(i == 1) {
        console.log(i + " banana");
    } else if(i > 1) {
        console.log(i +  " bananas");
    } else {
        console.log("ошибка");
    }
}

//===========================================//

let n = +prompt("введите число")

let s = 0

for(let i = 0; i <= n; i++) {  
if(i % 2 == 0) {
    s = s + i
}
}

console.log("Сумма всех чётных чисел: " + s);

//===========================================//

let num = +prompt("введите число")

let power = +prompt("введите степень")

for (let res = 0; res <= num ** power; res++) {
    if (res == num ** power) {
        alert("результат: " + res)
    }
}