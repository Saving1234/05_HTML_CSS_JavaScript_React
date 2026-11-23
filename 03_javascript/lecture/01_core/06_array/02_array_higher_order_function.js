//배열의 고차함수.
// 함수를 인자로 받거나 함수를 리턴하는 함수.   콜백 함수를 받아서 씀.

//sort - 정렬 기준으로 콜백. + , -로 정렬기준 잡음.

const numbers = [10,3,54,5,2,6];
console.log(numbers.sort((a,b) => b-a));

const users = [
    {name: "홍길동", age: 30},
    {name: "장발장", age: 320},
    {name: "성심당", age: 310},

]

console.log(users.sort((a,b) => a.age - b.age));

const fruits = ["사과", "포도"];

fruits.forEach(function(item, index, rrr) {
    console.log(index, item, rrr.length);
    
});
// console.log(a);

const types = [true, 1, "text"].map((item) => typeof item);
console.log(types);

//filter : 조건에 맞는 요소만 남긴 새 배열을 반환.
console.log([1,2,3,4,5,6].filter((item) => item %2 ===1));

//reduce 배열을 하나의 값으로 모은다.

const scores = [10,20,30];

//누적값, 현재값, 인덱스, 배열을 모을 수 있다??
// 두번째 인자로 누적값의 초기값을 준다??
// 콜백이 반환되는 값이 다음 호출의 누적값으로 전달된다.

console.log(scores.reduce((acc, cur, index) => {console.log(`${index}번째 : 누적 ${acc} + 현재${cur} = ${acc+cur}`);
return acc + cur;  // 두번째 인자로 누적값의 초기값을 준다??
},10),);

//find : 조건에 맞는 첫번째를 찾는다.

console.log(users.find((user) => user.name === "장발장")); //조건이 name이 장발장인 행을 찾아오는 것이기에.
console.log(users.findIndex((user) => user.name === "장발장")); //인덱스로도 값을 찾을 수 있다.









