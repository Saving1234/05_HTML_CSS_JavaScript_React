/**
 * 자바 스크립트의 함수는 객체.
 *  함수는 값으로 취급 가능.
 *  프로퍼티의 값으로 더 쓸 수 있음. -> 메서드
 * 
 */

var dog = {
    name: '구찌',

    //자바 스크립트에서는 this를 생략할 수 없다.
    eat: function(food){
        console.log(`${this.name}은(는) ${food}를 먹습니다.`);
        
    },
};

dog.eat("고구마");

var eating = dog.eat; //함수 자체만으로 값으로 가지고 옴. 함수만 변수에 옮겨 담을 수도있다.

eating("고기");

console.log(typeof eating); //function으로 되어있음. 함수로.

//함수를 변수에 넣어 옮겨줄 수도 있다. 내용도 덮어씌워서.
var cat = {
    name: '나비',
    eat: eating
};

cat.eat('생선');
