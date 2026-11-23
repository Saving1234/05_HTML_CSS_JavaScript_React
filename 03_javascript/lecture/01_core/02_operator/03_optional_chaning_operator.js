//옵셔널 체이닝 연산자.

//자바에서는 NPE Exception 막기 위해, null 검증.if(0bj == null){}

var sum = null;

//변수 뒤에 ?를 붙여 참조하면 옵셔널 체이닝.
//프로퍼티란? 자바의 필드같은 느낌.
var val = sum?.value; //value가 있으면 주고, 없으면 주지마라. 삼항 연산자 같은 느낌.
// var val = sum.value;

console.log(val); //오류 대신 undefined가 담김.
