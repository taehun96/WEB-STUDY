let nums = [];
for (let i = 0 ; i <= 100 ; i++) {
    nums.push(i);
}
console.log("원본배열:", nums);

// for문
let sum1 = 0;
for( let i = 0 ; i < nums.length ; i++){
    sum1 += nums[i];
}
console.log("for문 합:", sum1);
console.log("------------------")

// For of문
let sum2 = 0;
for(let num of nums) {
    sum2 += num;
}
console.log("For of문 합:", sum2);
console.log("------------------")

// forEach문
let sum3 = 0;
nums.forEach((nums) => sum3 += nums);
console.log("forEach문 합:", sum3);
console.log("------------------")

// reduce
let sum4 = nums.reduce((acc, cur) => acc + cur);
console.log("reduce 합:", sum4);