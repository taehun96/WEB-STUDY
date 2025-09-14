let age = Number(prompt("나이를 입력하세요"));
console.log("입력한 나이", age);

if (age >= 20) {
    console.log("성인");
} else if (age >= 17) {
    console.log("고등학생");
} else if (age >= 14) {
    console.log("중학생");
} else if (age >= 8) {
    console.log("초등학생");
} else if (age >= 0) {
    console.log("유아");
} else {
    console.log("올바른 나이가 아닙니다.")
}

// 이렇게도 가능
// if (age >= 20) console.log("성인");
// else if (age >= 17) console.log("고등학생");
// else if (age >= 14) console.log("중학생");
// else if (age >= 8) console.log("초등학생");
// else if (age >= 0) console.log("유아");
// else console.log("올바른 나이가 아닙니다.");