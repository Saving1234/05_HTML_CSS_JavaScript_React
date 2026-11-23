// data type.

// 원시타입 : number, string, underfined, null, symbol, bigint
// 객체타입 : 이것들 이외의 모든 값(객체, 배열, 함수) 자바 스크립트는 함수만으로 객체를 만들 수 있다.
// 메서드 : 클래스 안에 있는 함수.
// 함수 :  클래스와 별개로 생성되는 함수.

//변수를 만들겠다는 선언.
// 자바 스크립트에서는 이게 다 number라는 타입.
var integer = 10;
var integer = 5.5;
var integer = 100.0;

// 이럴 때 나온다.
// 문제. 컴파일 에러가 안뜸.
var integer = Infinity // 양의 무한대. 
console.log(10/0);

var integer = Infinity // 음의 무한대.
console.log(10/ -0);

var integer = NaN // 산술 연산 불가(not a number. 숫자가 아니다.)
console.log(1* '문자열');

//문자열
// ``, '',"" 모두 동일.
String = 'Java';
String = "Java";

//템플릿 러터럴 : 표현식 삽입, 멀티라인 기능을 제공하는 표기법.
String = `Java`;

//줄 바꿈이 안됨. 자바는 
var str = '안녕하세요. \n반갑습니다.'

console.log(str);


var num =11;

//`` 이건 줄바꿈 됨.

str= `안녕하세요 ${num}
반갑습니다`;
console.log('');

//boolean 타입도 가능.
console.log(true);
console.log(false);

//typeof : 뒤에 오는 값의 타입을 알려주는 키워드

console.log(typeof{}); // 객체
console.log(typeof[]); // 배열









