//중첩함수
//함수 안의 함수를 의미.

function outer() {
    var outerVa = '외부함수'

     function inner() {
        var innerVal = '내부함수'

        console.log(outerVa, innerVal);
        
     }

     //함수 안의 함수를 꺼내서 호출할 수도 있다.
     inner();
}

outer();

// inner();  스코프가 다르기에, 찾을 수 없음. 외부에서는 내부함수도, 내부함수의 변수도 불수가 없다.
//내부함수는 언제 쓰나? 함수 자체를 return 할 때 사용.
//클로저. 내부함수가 외부함수의 값을 가질 때??? 같은 스코프 상의 변수를 계속 참조(기억)하는 것.
/** 내부 함수의 호출을 숨김.
 * 내부에 있는 함수가 외부 함수의 변수를 기억을 해서 가지고 있게 한다.
 * 외부함수를 여러번 호출해도 서로, 간섭하지 않는다.
 */

function createCounter(start){
    var count = start;

    //return으로 , 내부함수도 사용할 수 있다.
    return function () {
        count = count +1;
        return count;
    };

};

// 리액트에서 쓸 때 이런 형태가 가장 많이 쓰일 수 있음.

var counter1 = createCounter(10);
console.log(counter1());
console.log(counter1());
console.log(counter1());

// 클로저(closure) -> 내부함수가 자신이 선언된 외부 스코프의 변수를 기억하고 
// 외부함수의 실행이 끝난 뒤에도 변수에 접근할 수 있는 것.

var counter2 = createCounter(10);
console.log(counter2());
console.log(counter2());
console.log(counter2());