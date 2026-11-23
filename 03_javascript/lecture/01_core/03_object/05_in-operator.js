//in operator.
// 프로퍼티가 객체에 존재하는지 확인하는 연산자.

var student = {
    name: "유관순",
    age: 16,
    test: undefined,
};

//프로퍼티가 없는 것과 키가 없는 것을 구분 못함.
console.log(student.name === undefined);
console.log(student.height === undefined); //키가 있는지 없는지 모름. 
console.log(student.test === undefined); //프로퍼티는 있는데, 키가 없는지 모름.


//프로퍼티가 있는지, 없는지를 정확히 구분하기 위해 in을 씀.
console.log('name' in student);
console.log('height' in student);
console.log('test' in student);

//for -in 반복문.
//객체의 프로퍼티 키를 꺼내서 

var student2 = {
    name: "유관순",
    age: 16,
    test: undefined,
    getIngo: function(){
        return `${this.name}은 ${this.age}이다`
    }
};

for (var key in student){
    console.log(`key : ${key}`);
    console.log(`student[key] : ${student[key]}`);
    
}

//향상된 for 문.
var num = [10,20,30];
for (var value in num) {
    console.log(value);
    
}

//of 쓰면 안에 값들 꺼내올 수 있다.
var num = [10,20,30];
for (var value of num) {
    console.log("value :",value);
    
}

