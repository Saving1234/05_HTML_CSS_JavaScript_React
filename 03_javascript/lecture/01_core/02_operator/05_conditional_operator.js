//조건연산자, 삼항연산자.

var score = 85;

// var result = score >=60 ? '합격' : '불합격';
// console.log(result);

var result = '';
if(score >= 60){
    result = '합격';
}else{
    result= '불합격';
}

console.log(result);

/**
 * 쓰임이 다름.
 * if 문 : 값이 될 수 없음 - > 변수에 감거나, 다른 식 안에 넣을 수가 없음.
 * 삼항연산자 : 표현식 그 자체가 값이 됨. -> 값이 들어갈 자리에 넣을 수가 있음.
 * 
 */

var count =0;
console.log(`장바구니 : ${count > 0 ? count + "개" : "비어있음"}`);

var user = {
    name: '홍길동', age: 17
};

var badge = {
    name: user.name,
    type: user.age >= 20 ? "성인" : "아이"
};

console.log('결과값', badge);




