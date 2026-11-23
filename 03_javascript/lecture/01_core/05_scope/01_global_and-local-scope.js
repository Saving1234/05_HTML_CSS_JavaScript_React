/**
 * 전역 스코프 : 코드의 가장 바깥쪽 영역 -> 여기서 선언하면 어디서든 참조 가능.
 * 지역 스코프 : 함수의 내부 -> 여기서 선언한건 자신과 하위 스코프에서만 참조 가능.
 *
 * 스코프 : 변수나 함수가 선언되어 있는 범위.
 */

//전역스코프
var x = "global x";
var y = "global y";

//로컬스코프
function outer() {
  var z = "outer()local z";

  console.log(x);
  console.log(y);
  console.log(z);

  function inner() {
    var x = "inner() local x";
    console.log(x);  //스코프에서 가장 가까운 것을 찾아옴. 바로 위에 스코프.
    console.log(y);
    console.log(z);
  }

  inner();
}

outer();

console.log(`전역 스코프에서 x : ${x}`); //함수 바깥에서 가져옴.
// console.log(`전역 스코프에서 x : ${z}`); //함수 바깥에 없으니 not.

/**
 * 아래에서 위로 가져온다.
 * 가장 가까운 스코프에서 찾고, 없으면 그 다음 스코프, 없으면 또 그 다음 스코프.
 * 스코프 체인.
 * 
 * 전역 스코프
 * 
 * outer 지역 스코프
 * 
 * inner 지역 스코프.
 * 
 */

//암묵적 전역. 선언하지 않고 변수명만 작성했을 때는 작동됨. 
//자바 스크립트 엔진이 변수를 찾아 돌아다님. 함수 안에서  var, let, const 없이 값을 할당하면,
//  끝내 못 찾으면 전역에 변수를 만들어냄.
// 그래서 문제.
// 
function leakVariable(){
    leaked = "선언없이 할당";
};

leakVariable();

console.log(leaked);
