//함수의 호이스팅.
//끌어올릴 때.

//원래 코드는 위에서 아래로 갈테지만, 함수를 아래에 선언해놔도 동작. 함수의 선언이 코드의 선두로 끌어올려진 것처럼.

console.log(hello("bear"));

function hello(name){
 return `${name} 님 안녕하시부리!`;
};


// 변수로 선언했을 때(표현식), 호이스팅이 적용되지 않음.
// 보통 호이스팅은 잘 안씀. 이유는, 해당 함수가 맨 밑에 있어도 찾아가기 때문에 용량이 든다?




var bye = function (name){
     return `${name} 님 안녕히 가시입시소소!`;
};

console.log(bye("개개"));