//배열
/**
 * 여러 개의 값을 순차적으로 나열한 자료구조
 * JavaScript -> 크기가 자유롭게 늘어남, 아무 값이나 섞어 담을 수 있음.
 */

const fruits = ["바나나", "복숭아", "키위"]
console.log(fruits);
console.log(typeof fruits); // 따로 배열이란 값은 없다. object 타입으로 나옴.

console.log(fruits[0]); //자바처럼 인덱스로 찾아옴.
console.log(fruits[3]); // 인덱스 벗어나도 오류 x. undefined 나올 뿐.

console.log(fruits.length);

for (const fruit of fruits) {
    console.log(fruit);
    
}

//무엇이든 담을 수 있다.
//문법 상으로는 가능하나, 쓰진 않음.
//배열을 쓰는 경우는, 자바에서 스트림을 쓸 때처럼 사용한다.

const mixed = ["홍길동", 20, true, null, undefined, [], {}, function () {}];
console.log(mixed);

const users = [

    {id: 1, name: "유관순"},
    {id: 2, name: "정찬성"},
];

//스트림처럼 map으로 변환.
// map은 고차함수.  => 콜백함수를 매개변수로 받으니까. 
// 함수는 일급객체이기 때문에 받을 수도 있고 보낼 수도 있다???

console.log(users.map((user) => user.name));







