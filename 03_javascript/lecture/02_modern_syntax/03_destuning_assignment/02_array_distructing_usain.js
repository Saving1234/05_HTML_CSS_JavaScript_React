//왼쪽에는 변수가 아니여도 올 수 있다.

const user = {};
[user.firstName, user.lastName] = "Gwansoon Yu".split(" "); // user의 각 변수에 띄어쓰기 기준으로 분리해서 넣는다.
console.log(user);

//변수 값 교체하기.

let student = "유관순";
let teacher = "홍홍홍";

[student, teacher] = [teacher, student]; //학생과 교사를 바꾼다.

console.log(`학생 : ${student}, 교사 : ${teacher
}`);


//rest parameter 요소로 나머지 가져오기.

const [sgin1, sgin2, ...rest] = ["양자리", "물병자리", "황소자리", "물고기자리"]; //양자리, 물병은 사인 1,2. 나머지는 rest에 들어감.
console.log(rest);


//기본값 설정하기.

const [name1, name2] = ["길동"];
console.log(name2); //갑 없음.배열 값이 하나밖에 없으니.
console.log(name1);

//기본값 설정을 하면?
const [named1 = "아무개", named2 = "김"] = ["길동"];
console.log(named2); //값이 없지만 기본값이 있기에, 기본값이 저장됨.
console.log(named1); //길동으로 대체되나.


