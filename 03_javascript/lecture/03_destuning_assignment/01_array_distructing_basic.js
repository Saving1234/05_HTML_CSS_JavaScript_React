//배열의 구조분해할당.
// 많이 헤깔림.

/**
 *  배열이나 객체를 분해해서 변수에 한번에 담는 문법.
 * 한번에 꺼내서 한중에 담을 수도 있음.
 */

const nameArr = ["gilding", "gogo"];

//변수를 배열로 정의.
//배열의 값이 두 변수에 담김.
// [firstName, lastName]  : 배열 모양으로 분해하겠다는 선언. 이터러블은 모두 올 수 있음.
const [firstName, lastName] = nameArr;

console.log(firstName);
console.log(lastName);

const [char1, char2] = "JS";
console.log(char1);
console.log(char2);

//함수의 반환값을 바로 분해하기.

console.log('Saimdang shin'.split(" ")); //쪼갠 결과물을 배열에 담음.
const[firstName2, lastName2] = "Saimdang shin".split(" ");
console.log(firstName2);
console.log(lastName2);


//필요없는 요소 건너띄기.

const [first, , last] = ["firstName", "middleName", "lastName"];
console.log(first);
console.log(last);

//변수가 더 많을 떄
const [a, b, c] = [1,2];
console.log(a,b,c); //남는 요소는 undefided가 된다.

const [d] = [1,2,3];
console.log(d); 

// 이것들을 어떻게 활용할까?>









