/**
 * javaScript -> 객체 기반 프로그래밍 언어
 * 원시 타입 제외하고 전부 object 타입.
 * 
 * 자바 스크립트 객체.
 * 프로퍼티로 구성된 집합 프로퍼티 -> keyValue의 쌍. 
 * 프로퍼티 : 객체의 상태를 나타내는 값 (data) -> 자바의 필드.
 * 메서드 : 프로퍼티가 함수인 경우를 부르는 이름.
 * 
 * 자바는 객체를 만들려면 new 를 썼음. 클래스 기반이라. 생성자가 있어야 했고, 생성자를 만들려면 해당 클래스가 있었어야 했음.
 * 자바 스크립트는 클래스가 없어도 객체를 만든다. 프로토 타입 기반이라. ,, 클래스도 만들 수 있음. {} 객체리터럴만 쓰면 계속 객체 만들 수 있음.
 * 
 */

var student = {

    //프로퍼티
    name: '유관순',
    age: 16,

    //메서드. 프로퍼티 이용해 조작할 수 있는 동작.
    // 현재 function의 이름을 붙이지 않았음에도 작동이 됨. 이름 생략(익명함수). 
    getInfo: function(){
        return `${this.name}은 ${this.age}세 입니다.`
    },
};

//객체 만들 때는 컴마를 안넣어도 컴파일 오류가 안나기에, 컴마를 붙힌다. 객체 끝 중괄호에는 ;을 붙힌다. 자바와는 살짝 다름.

console.log(typeof student);
console.log(student);
console.log(student.getInfo); //프로퍼티 값으로만 꺼내면 함수 자체를 가리킴.
console.log(student.getInfo());

//key - value : key에 해당하는 값은 문자열.
//변수에 하이폰을 넣으면 문제가 생긴다. 왜? 
// 식별자 네이밍규칙에 의해(변수의 이름으로 쓸 수 있는 형태)일 경우 생략 가능
//공백이나 , - 섞여서 규칙을 다르지 않을 경우는 따음표를 써야함.
//map처럼 키가 중복되지 않는다. 뒤에 쓴 값으로 덮어씌어짐.(normal.)
var keyExample = {
        normal: 'normal value',
        "dash-key": 'dash value',
        normal: 'new value'

};

console.log(keyExample);

//프로퍼티 동저거 생성.

//객체에서 값 꺼내고 싶을 때 [].


console.log(keyExample.normal);


//동적생성

var key = 'test';
keyExample[key] = "test value";

console.log(keyExample);



