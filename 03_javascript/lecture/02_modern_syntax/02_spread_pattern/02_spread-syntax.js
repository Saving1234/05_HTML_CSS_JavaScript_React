/**
 *  spread 문법 -> 전개문법
 * 
 * 하나로 뭉쳐있는 값의 집합을 펼쳐서 개별값의 목록으로 만든다.
 */

//배열이 아니라, 숫자 목록을 인수로 받는다.
console.log(Math.max(10,30,20));   // 전달된 숫자들 중에 가장 큰 수 반환.

const arr = [10, 20, 30];
console.log(Math.max(...arr)); //배열이라, NaN. ==> ... 스프레드 문법 사용하면 인자를 싹 다 가지고 옴 -> 괄호를 벗겨줌 [10, 20, 30]의 괄호를 벗김. ==> 함수를 받아 실행할 수 없다면, spread를 사용해 괄호를 벗김.

const arr1 = [10, 20, 30];
const arr2 = [100, 200, 300];

console.log("---" + Math.min(...arr1, ...arr2));

//배열을 바꾸는 것인가? x
console.log(arr1);


const user = {name: "홍길동", age: 25};

//이터러블 하지 않는다. Spread syntax requires ...iterable[Symbol.iterator] to be a function.  스프레드는 이터러블을 해야 함. 
// 일반 객체는 Iterable이 아니라서 펼칠 수 없음.

// console.log(...user); 


//객체 리터럴 안에서 객체를 펼치는 것은 가능.
//기본값을 준비하고, 같은 값이 있으면 나중 값으로 덮어 씌울 때.
console.log({...user});


console.log({...user, age: 21});
console.log({...user, age: 21, gender: "남", city: "서울"}); //값 추가도 가능.

// 객체에 넣어서 사용도 함.
const defaults = {size: "md", color: "gray"};
const options = {color: "blue"};

    console.log({...defaults, ...options});


