/**
 *  객체와 배열은 값이 아니라 주소를 비교한다.
 * -> 변수에 그대로 대입하면, 변수가 아니라 같은 것을 가리킴.
 * -> 복사를 할 때는 스프레드 문법을 사용할 것.
 * -> 얕은 복사.
 */

const original = [10, 20, 30];
const sameOne = original; //주소값만 복사.

sameOne.push(50); //추가???
console.log(original); //원본도 바뀜. 주소값을 복사했기에, 원본과 같은 영역. 카피가 원본 그 자체.

const arr= [10, 20, 30];

const arrayCopy = [...arr];
console.log(arr);
console.log(arrayCopy);
console.log(arr == arrayCopy); 

//왜 다를까?

//스프레드문법으로 데이터만 복사.
// 원본에는 변화가 없음. 복사본에만 변화.
// =====>>> 스프레드는 데이터만 복사하기에, 원본과 다른 영역.
arrayCopy.push(50);
console.log(arr);
console.log(arrayCopy);

//객체에서도 마찬가지. 당연하겠지만.

const obj = {name: "홍길동", age: 20};
const objCopy = {...obj};

console.log(obj);
console.log(objCopy);
console.log(obj === objCopy);

objCopy.age = 30;
console.log(obj);
console.log(objCopy);

//얕은복사란?

const origin = {
    name: "홍길동",
    address: {city: "서울", zip: "04254"},
};

const shallow = {...origin};

shallow.name = "유관순";
console.log(origin.name); //바깥의 프로퍼티는 안바뀜.

shallow.address.city = "부산";
console.log(origin.address.city); //안쪽 프로퍼티는 바뀜.
console.log(shallow);

console.log(origin.address.city === shallow.address.city);

// 배우는 이유? javascript 외부 api 호출 -> 이떄 가지고 오는 데이터 원본이 중요. 원본이 바뀌면 안됨. -> 복사해서 사용.

//안쪽에도 스프레드 넣어서 붙여넣기.
const nested = {
    ...origin,
    address: {...origin.address},
};

nested.address.city = "대전";
console.log(origin.address.city);

//구조가 많을 때는 structuredClone 사용.
const deep = structuredClone(origin);
deep.address.city = "시흥";
console.log(origin.address.city);












