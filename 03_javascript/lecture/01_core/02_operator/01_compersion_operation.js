//비교 연산자.

/**
 *  ==      : 타입을 변환한 후, 값비교
 *  ===     : 타입 변환없이 타입까지 비교. 일반적으로는 이것만 씀
 */

console.log(0==''); //둘 다 숫자 0으로 변경됨. 값만 비교.
console.log(0==false);

console.log(0===''); //타입까지 비교하기 때문에 false. 0 number. '' String.
console.log(0===false);

//변수에 객체를 넣을 수 있음.
//객체 리터럴. 
//이게 json.
//왜 지금 쓰나? 자바에서도 객체는 주소값 비교했듯,  객체와 배열 비교할 때, 
var a = {
        name: 'bear'
}

var b = {
        name: 'bear'
}

console.log(`a==b : ${a==b}`);

var c = a;
 console.log(`a===c  ${a===c}` );
 


