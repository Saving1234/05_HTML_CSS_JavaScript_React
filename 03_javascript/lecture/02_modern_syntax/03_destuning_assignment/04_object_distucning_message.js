
// 기본값 설정하기.

const shirts = { productName: "베이직셔츠"};

//등호가 있으면, 구조분해. 클론이 있으면 프로퍼티의 값.
const {productName = "어떤 상품", color= "어떤 색상", price=0} = shirts;
// const test = {productName: "어떤 상품", color: "어떤 색상", price: 0} = shirts;



console.log(productName);
console.log(color);
console.log(price);


// 구조분해하여, 변경값을 넣었다면, 변경값 변수츷 출력해야 변경값이 나옴.
const { color : shirtsColor = "흰색"} = shirts;
console.log(shirtsColor);

//기본값이 적용되는 기준.
//undefined일 때만 적용됨. 
//null을 하나의 값으로 인정하기에 안됨.
const fromServer = { nickName : null, points : 0};

const  { nickName = "이름없음", points = 100} = fromServer;

console.log(nickName);
console.log(points);

console.log(fromServer.nickName ?? "이름없음"); //nullish를 써야 가능.

//필요한 것만 골라 뽑기.

const pants = {
    productName: "베기펜츠",
    color: "파랑",
    price: 3000,
    stock: 12,
    createdAT: "2026-11-23"
}

const {productName: productName} = pants;

// 나머지 고를 때. restarray?
const { productName: onlyName, ...rest} =pants;
console.log(onlyName);
console.log(rest);







