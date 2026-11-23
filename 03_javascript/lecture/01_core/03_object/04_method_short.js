//메서드 축약.

//원본
var dog = {
    name: '구찌',

    //자바 스크립트에서는 this를 생략할 수 없다.
    eat: function(food){
        console.log(`${this.name}은(는) ${food}를 먹습니다.`);
        
    },
};



//축약
var dog2 = {
    name: '구찌',

    //자바 스크립트에서는 this를 생략할 수 없다.
    eat(food){
        console.log(`${this.name}은(는) ${food}를 먹습니다.`);
        
    },
};


dog2.eat("햄버거");


//화살표 함수
//this가 객체를 가리키지 않음, 객체의 바깥 범위의 this를 사용.
// 화살표에서는 this를 사용하지 않음.!!

var dog3 = {
    name: '구찌',

    //자바 스크립트에서는 this를 생략할 수 없다.
    eat: (food) => {
        console.log(`${this.name}은(는) ${food}를 먹습니다.`);
        
    },
};

 dog3.eat("왕족발");

 