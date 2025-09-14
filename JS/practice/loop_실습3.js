// 0 ~ 100 까지의 숫자 중에서 2 또는 5의 배수의 총합 구하기
let i = 0;
let sum = 0;

while (i < 101) {
    if (i % 2 === 0 || i % 5 === 0) {
        sum += i;
    }
    i++;
}

console.log("총합:", sum);
