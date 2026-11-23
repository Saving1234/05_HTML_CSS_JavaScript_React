//화살표 함수 기본 문법.

//function 대신 화살표를 이용해서 함수를 더 짧게 쓰자. 람다식과 같음.
// 자바 람다에서는 함수형 인터페이스가 필요했음.
//자바스크립트에서는 어디에서나 축약식을 쓸 수 있음.

var message = function(){
    return "hello world";
};

//function 대신 화살표를 쓸 수 있다.
var message2 = () => {
    return "hello world";
};

//구현부가 한줄이면 중괄호와 return을 생략할 수 있다.
var message3 = () => "hello world";

//매개변수가 있다??
var message3 = (val1, val2) => `hello world ${val1}, ${val2}`;

//매개변수가 한개라면?  소괄호 생략 가능.
var message3 = val1 => `hello world ${val1}`;

var createUser = (id, name) => ({id, name});   //return을 객체 리터널 형식으로 하였음. 이런 식으로 코드를 대부분 짬.
console.log(createUser(1, "dd"));

