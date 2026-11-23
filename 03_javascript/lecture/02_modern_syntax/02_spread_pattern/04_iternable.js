/**
 *  iterable 
 * 순회할 수 있는 것.
 * 
 * 할 수 있는 것 .
 *  1. for ...of 반복문 사용.
 *  2. 스프레드 문법 [...]
 *  3. 구조분해할당 const [a,b] = 값.
 * 
 * 대표적인 이터러블  - 배열 / 문자열
 */

const fruits = ["사과", "배", "블루베리"];

for(const char of fruits){
    console.log(char);
    
}

//for ...of : 값을 꺼낸다. 이터러블에만 사용. 일반적으로 배열
//for ...in : 키(프로퍼티 이름)를 꺼낸다. 객체에서 사용.

//배열은 인덱스가 문자열 형태로 나오기 때문에 권장하지 않는다. 배열은 in으로 빼면.
for (const idx in fruits) {
    console.log("====" + idx);
    
}

//객체는 이터러블이 아님. 
//user is not iterable
const user = { name: "홍길동", age: 35};

for(const v of user){
    console.log(v);
    
}