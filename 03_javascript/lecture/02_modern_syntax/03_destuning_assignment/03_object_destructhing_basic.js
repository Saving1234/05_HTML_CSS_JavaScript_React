// 객체 구조 분해 할당 기본문법 . 중요!!!
// 객체는 프로퍼티 이름으로 분해. 

const pants = {
    productName: "베기팬츠",
    color: "검정색",
    print : 30000
}



// 프로퍼티 이름으로 분해. 이름으로 갖고 오기 때문에 순서는 딱히 필요 없음.
const {productName, print, color} = pants;
console.log(productName);
console.log(color);
console.log(print);

//객체의 값을 변수에 할당할 떄는?
/**
 * 다른 이름으로 받기.
 * {프로퍼티이름: 새 변수 이름}
 */

const {print: p1, productName: n1} = pants;
console.log(p1, n1);



//축약표현과 짝을 이룬다!

const id = 'p-0001';
const made = { id, price };

//구조분해할당.
const {id: gotid, price: kird} = made;

console.log(gotid);

