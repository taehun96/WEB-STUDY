let num = Number(prompt("숫자를 입력하세요 (최대 10000)"));

if (num > 10000) {
    console.log("10000 이하의 숫자만 입력하세요");
    } else {
        for (let i = 1 ; i <= num ; i++) {
            if (i % 13 === 0 && i % 2 === 1) {
                console.log(i);
            }
        }
    }

// for(let i = 1 ; i <= 10000 ; i++) {
//     if(i % 13 === 0 && i % 2 === 1) {
//         console.log(i)
//     }
// }

