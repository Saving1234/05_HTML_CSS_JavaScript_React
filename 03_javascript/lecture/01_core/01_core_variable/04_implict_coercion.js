// 암묵적 타입 변환.
// 어떻게 동작할까???

/**
 * 
 * 문자열 변환.
 * 
 * 문자열이 정수열로 변환되어버림.
 * +와 -는 하나라도 문자열이면 연결로 동작.
 */

console.log(10 + '20');
console.log(10 - '20');

//숫자로 변환.
console.log('10' * 5);
console.log('10' * "javascript"); //nan. 숫자로 바꿀 수 없으니까 nan 나옴.

//javaScript Truty 와 Falsy : Boolean
// Falsy 값 6개 제외 나머지는 Truthy 값임.
// Falsy : false, 0, '', null, undefined, NaN -> False로 취급됨.
// Truthy : 나머지.

var str = ""
str =0;
str=null;
str=[];
str={};

if(str){
    console.log('문자열이 있으면 참');
    
}else{
    console.log("falsy 없으면 거짓");
    
}

