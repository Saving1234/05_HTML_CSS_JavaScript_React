// 함수.
//코드뭉치

//함수선언문
//자바스크립트는 오버로드가 안됨. 그냥 덮어씌어짐.
function hello(name){
 return `${name} 님 안녕하시부리!`;
};


function hello(name, age){
 return `${name} 님 ${age}안녕하시부리!`;
};

console.log(hello("홍길동", 26));

//표현식 -> 리터럴로 함수를 만들어 변수에 할당하는 방식.
//값처럼 쓸 수 있는 객체. 일급 객체. 
// 변수에 할당할 수 있다.
/**함수의 인자로 전달할 수 있다.
 * 함수의 반환값으로 사용할 수 있다.
 */

var hello = function (name){
     return `${name} 님 안녕하시부리!`;
};

console.log(hello('정신'));



