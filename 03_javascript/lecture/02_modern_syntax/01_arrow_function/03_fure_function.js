/**
 * 순수함수 (pure function)
 *  1. 같은 인자를 넣으면 언제나 같은 값을 반환. 외부상태에 의존하지 않는다.
 *  2. 함수 바깥의 어떤 것도 바꾸지 않는다. 부수 효과가 없다.
 *  3. 콜백함수를 사용할 때 씀. --> 다른 상태값까지 조작을 하게되면 조정이 많이 필요하기에 값을 바꾸지 않도록.
 *
 * 부수효과
 *  : 함수가 반환값을 만드는 것 이외에 다른 영향을 주는 흔적.
 * (외부변수 변경, 인수로 받은 객체, 배열의 변경, console.log, 화면변경, 서버요청)
 *
 * */

const add = (a,b) => a+b; // 순수함수.

//비순수함수. 외부의 변수에 영향을 받고 있기에. rate가 바뀌면 반환값도 달라짐.
let rate = 0.1;
const multipleRate = price => price + price * rate;

console.log(multipleRate(5));

rate = 0.2;
console.log(multipleRate(5));



let visitCont = 0;
const visit = () => {
    visitCont++;
    return visitCont;
}; //외부의 변수 영향? 외부에서 받은 값이 ++로 달라지니까.

const addItem = (list, item) => {
    list.push(item);
    return list;
}


//순수함수로 변경.  --> 쓰는 이유? 함수만 보고서도 결과를 알 수 있기에.
const addItemPure = (list, item) => {
    //concat : 새로운 리스트 만들어 내용물을 합쳐줌
    list.concat(item);
};



