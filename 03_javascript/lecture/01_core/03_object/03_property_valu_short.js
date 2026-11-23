/**
 *  프로퍼티 값 단축 구문.
 *  -> ai 코드 생성 대부분 단축시킴.
 */

var id ='p-001';
var price = 3000000000;

var product= {
    id: id,
    price: price
};

console.log(product);

//프로퍼티 키랑 변수명이 같을 때는 생략 가능.
var product2 = {
    
    id,
    price
};

console.log(product2);

var product = {id, price, description: "비싸요"};

//나중에는 이렇게 한다. return{id, price} 이것을 객체형태로 return. --> react 형태에서 자주 보임.
