let mathScore = Number(prompt("수학점수 입력"));
console.log("수학점수", mathScore);
let engScore = Number(prompt("영어점수 입력"));
console.log("영어점수", engScore);
let avg = (mathScore + engScore) / 2;
console.log("점수평균", avg);
console.log(`과목의 평균 점수는 ${avg}점 입니다.`);