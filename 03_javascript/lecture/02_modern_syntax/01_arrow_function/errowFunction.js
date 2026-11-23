
//화살표 함수는 this를 만들지 않는다. 왜??

const theater = {
    store: 'CGV 가산점',
    title: ['치이카와', '최종면접'],

    //for-each로 인자로 넘겨준 함수. (자신의 this를 가리키지 않기에, 그 상위의 this를 가리킴.)
    showByArrow(){ 
        this.title.forEach(title => console.log(this.store + ':' + title));  //중괄호 밖의 this를 의미.
        
    },

    showByNomal(){ //자신만의 this를 가지고 있음.  this.title 여기서는 theater의 title을 가리킴. 함수 자신.
       
        this.title.forEach(function(title) {console.log(this.store + ':' + title)} ); //일반 함수의 필드 안에 있는 this. 즉, 객체 자신. foreach는 콜백을 객체 없이 호출하게 됨 -> 즉, this를 지정하지 못함(undefined)
}};

theater.showByArrow();

console.log('-----------');


theater.showByNomal();

//참고 예시.

const dog= {
    name: '구찌',
    
    eatArrow: (food) => console.log(`${this.name}은 ${this.food} 먹음`),
    eatArrow: function(food){console.log(`${this.name}은 ${this.food} 먹음`)} 
    
}

//정리.
/**
 * 객체의 메서드를 정의할 때 : 메서드 축약표현 사용
 * 콜백 함수를 넘길 때 : 화살표 함수 사용
 */