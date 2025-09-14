// Promise
// 비동기 수행을 위한 객체
// 상태 : pending → fulfilled or rejected
// Producer / Consumer

// 1. Producer
// excuter 함수 : 실행함수 → Promise 생성시 자동 실행
// resolve : 성공시 호출
// reject : 실패시 호출
const promise = new Promise((resolve, reject) => {
    console.log("프로미스 실행...");
    setTimeout(() => {
        // 성공시 호출
        // resolve("taehun");

        // 실패시 호출
        reject(new Error("네트워크 에러"));
    }, 2000);
});

// 2. Consumer
// then : resolve되었을 때 실행 
// catch : reject 되었을 때 실행
// finally : 모든 실행이 끝나고 최종적으로 실행 → 성공 실패 여부에 상관없이 마지막에 호출
// value → resolve에서 받아온 값
// error → reject에서 받아온 값
promise //
    .then((value) => console.log("Consumer", value)) //.then(console.value)
    .catch((error) => console.log(error))
    .finally(() => console.log("마지막에 실행"));

// 3. Promise chaining
const fetchNumber = new Promise((resolve, reject) => {
    setTimeout(() => resolve(1),1000);
});

fetchNumber //
    .then((num) => num * 2)
    .then((num) => num * 3)
    .then((num) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => resolve(num + 10), 1000);
        });
    })
    .then((num) => console.log("Promise Chanining", num));


// Promise로 UserStorage 리팩토링
class UserStorage {
    // 로그인 기능
    loginUser(id, password) {
        // Promise 객체를 반환 (비동기 작업을 제어하기 위해 사용)
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if( // id와 password가 일치하면 로그인 성공 → resolve 실행
                    (id === "taehun" && password === "1234")
                ){
                    resolve(id); // 성공시 id를 다음 then으로 전달
                } else {
                    // 로그인 실패 → reject 실행
                    reject(new Error("존재하지 않는 계정입니다."));
                }
            }, 2000);
        });
    }
    // 권한(Roles) 확인 기능
    getRoles(user) {
        // Promise 객체 반환
        return new Promise((resolve, reject) => {
            // 서버에서 권한 확인 시뮬레이션
            setTimeout(() => {
                if(user === "taehun") {
                    resolve({name: "taehun", role: "student"});
                } else {
                    reject(new Error("권한이 없습니다."));
                }
            }, 1000);
        });
    }
}

// 실제 코드 실행 부분
// userStorage 인스턴스 생성
const userStorage = new UserStorage();
const id = prompt("아이디를 입력하세요");
const password = prompt("비밀번호를 입력하세요");

// 로그인 → 권한 확인 → 결과 출력
userStorage //
    .loginUser(id, password) //로그인 시도 → Promise 반환
    .then((id) => userStorage.getRoles(id)) // 로그인 성공시 → 해당 id로 권한 확인
    .then((user) => alert(`Hello ${user.name} 당신은! ${user.role}입니다.`)) // 권한 확인 성공시 사용자 정보 출력
    // .catch((error) => alert(error.message)); // 로그인 실패나 권한 확인 실패 시 에러 메세지 출력