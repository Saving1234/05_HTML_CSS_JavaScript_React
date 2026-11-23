/**
 *  단축 평가
 * java 단축평가.
 * a() && b()일 떄 , a() 가 false이면 b() 호출하지 않는다. -> 결과값이 boolean.
 * 
 * javaScript에서는?
 * a() && b()일 떄 , a() 가 false이면 b() 호출하지 않는다. -> 결과값이 피연산자 중 하나를 돌려줌.(a,b 중 하나. 연산을 당하는 놈들.).
 */

console.log('apple' || 'banana'); // apple 출력.
console.log(false || 'banana'); // banana 출력.
 
console.log('apple' &&'banana'); // banana 출력.
console.log(false && 'banana'); // false 출력.

var num =1;
if (num % 2 === 0){
    console.log('짝수');
    
} else{
    console.log('홀수');
    
}

console.log('==========아아아');


num %2 === 0 && console.log('짝수');
num %2 === 0 || console.log('홀수');

//변수가 null 또는 undefined인지 확인할 떄.

var someObject = null;
var val = someObject && someObject.value; //&&일 경우, 앞이 true이면 뒤가 우선.  falsy일 경우, 그 값을 변수에 넘김.

