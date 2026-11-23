/**
 *  함수 매개변수에서의 구조 분해
 */

function displayByPosition(producer = "아무개", width = 10, height = 20, items = []) {
    console.log(`${producer}, ${width} ${height}`);
    console.log(items);
    
    
}

//아이템이랑 프로듀서가 달라질 것 같을 때, 어떻게 할까?

displayByPosition("신사임당", undefined, undefined, ["coffe", "pop"]);


//구조분해할당을 한다면?

function displayProduct({producer = "아무개", width = 10, height = 20, items = [],}) {
    console.log(`${producer}, ${width} ${height}`);
    console.log(items);
    
    
}

//구조분해 할당.
// const exapleProduct = {
//     items: ["coffe", "dount"],
//     producer: "bear",
// };

const exapleProduct = {  //빈 객체 넣었을 때, 안넣은 대로 나옴.
    items: [],
    producer: "bear",
};

displayProduct(exapleProduct); //display에 실행. 생성자에 이것을 넣어 실행.