/**
 * 중첩 구조 분해.
 * 객체안에 객체가, 배열 안에 배열이 
 */

const product = {
    size: {
        width: 10,
        height: 30,
    },
    items: ["doll", "robot"],
};

//객체 꺼내야하니, 중괄호.
//배열 꺼내야하니, 배열.
const {size:{width: w, height:h}, items:[item1, item2]} = product;  //'size 안에 들어가서 분해해라' 라는 느낌. iteme 마찬가지

console.log(w);
console.log(h);
console.log(item1);
console.log(item2);

// console.log(size); //size is not defined. 

const {size} = product; // const에서 size는 객체가 아닌, product의 size를 분해해서 가져온 것이기에 객체가 아님. 객체 자체로 꺼내야 꺼내짐.

console.log(size);

//옵셔널 체이닝이 더 안전.
// 하지만 값이 많을 수록 안에 있는 내용을 꺼내기 힘들기에, 중첩 구조 분해로 하기도 한다!!
//const name = response?.like?.  값 있으면 옆으로, 없으면 끝.





