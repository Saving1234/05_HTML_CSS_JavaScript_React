/* 문제 04. 대입과 복사, 얕은 복사
   유형 : 출력 예측 | 난이도 : ★★★

   코드를 위에서부터 차례로 따라가며 각 줄의 결과를 예상해서 적어 보자.
   "같은 것을 가리키는가, 새로 만들었는가" 를 하나씩 따져 본다.
*/

const a = [1, 2];
const b = a;
const c = [...a];
b.push(3);   // push : 추가로 인덱스 안에 값을 넣겠다.

console.log(a);              // 예상 : [1,2,3]
console.log(c);              // 예상 : [1,2,3] ==> 1,2 . 추가하기 전에 a를 가져왔으니까.
console.log(a === b);        // 예상 : true . 주소값을 볼테니. 
console.log(a === c);        // 예상 : false


const user = { name: '홍길동', address: { city: '서울' } };
const copy = { ...user };
copy.name = '유관순';
copy.address.city = '부산';

console.log(user.name);                       // 예상 : 홍길동
console.log(user.address.city);               // 예상 : 서울
console.log(user.address === copy.address);   // 예상 : 값을 보는거니까 true?


const deep = structuredClone(user);  //structuredClone : 깊은 복사. 안쪽의 address까지 복제하여 새 객체를 만듦. 주소도 새로 팜으로, 원본에 영향을 끼치지 않음.
deep.address.city = '대전';

console.log(user.address.city);               // 예상 : 대전 ==> 서울
