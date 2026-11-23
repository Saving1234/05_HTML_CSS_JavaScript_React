/**
 * let : 변수 선언 (값을 바꿀 수 있음)
 * const : 변수 선언 (값을 바꿀 수 없음) 상수??
 * 
 * 기본적으로는 const 사용. 값을 꼭 바꿔야할 때만 let 씀. var는 안씀.
 */

// 중복선언이 허용되는 문제 해결.
//중복 선언 제한

let mes = "안녕하세요";
console.log(mes);

// let mes = "안녕히 가세요";
// console.log(mes);


//스코프.

//for문의 값을 for 문 밖에서도 사용할 수 있음. var를 쓰면.
// 바깥으로 값이 노출되어버림. if 문도 마찬가지겠지.
//var의 경우 '함수'만을 지역 범위로 인정함. for문 같은 건 함수가 아니니, 지역범위로 인정하지 않음.


//let 같은 경우는 for문 안에서만 꺼낼 수 있다는 것을 명시.,

for (let i =0; i <10; i++){console.log(i);}
    // console.log(i);


//변수 호이스팅.

//var로 선언한 변수는 선언문보다 앞에서 참조해도 오류없이 underfined가 나옴. 오류가 안나니, 문제가 어디서 터졌는지 알 수 없음.

//초기화 하기 전까지는 사용할 수 없다.
// console.log(test);


let test = "반갑습니다";

console.log(test);



//const 사용. (상수같은 개념)
// 재할당 금지.

const DISCOUNT_RATE = 0.15;
// DISCOUNT_RATE = 0.5;

//선언과 동시에 초기화가 되어야한다.
// const y;
const y = "";

//const로 선언해도 객체의 내용은 바뀐다!!!!!!
// 변수에 객체나 배열을 담으면 참조값을 저장한다.

const student = {name: "홍길동", age: 20,};

student.name = "유관순";
console.log(student);

//student = {} 새 객체를 할당하는 것이기에, 안됨. 주소를 바꾸는 것은 안됨.





