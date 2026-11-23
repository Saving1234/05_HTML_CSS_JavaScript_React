/* 문제 01. 이터러블인 것과 아닌 것
   유형 : 출력 예측 | 난이도 : ★☆☆

   [1] 각 줄의 결과를 예상해서 적어 보자.
   [2] 주석 처리된 줄을 풀면 어떻게 될지 예상한다.
*/

const fruits = ['사과', '배'];
const word = 'JS';
const user = { name: '홍길동', age: 20 };

//of는 값을 가져오는 것.
//in은 key를 가져오는 것.

// [1]
for (const fruit of fruits) console.log(fruit);     // 예상 : 사과, 배
for (const ch of word) console.log(ch);             // 예상 : j,s
for (const idx in fruits) console.log(typeof idx);  // 예상 : string, string
for (const key in user) console.log(key);           // 예상 : name, age
console.log([...word]);                             // 예상 : js
console.log([...fruits, ...word]);                  // 예상 : 사과, 배, j, s

console.log('=============');

// [2]
for (const v of {user}) console.log(v);            // 예상 : 홍길동, 20. 객체는 이터너블이 아니라서, for, 스테러블로가져올 수가 없음.
console.log({...user});                          // 예상 : json형태로
