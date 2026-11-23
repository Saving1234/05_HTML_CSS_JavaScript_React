/**
 * 콜백 함수
 *  다른 함수에 인자로 전달되어, 그 함수가 대신 호출해주는 함수.
 */

const sayHello = () => "안녕하세요";

console.log(typeof sayHello); // 함수 자체.
console.log(typeof sayHello()); // 호출 : 함수나 메서드를 사용. ()붙인 것은 함수의 값 형태로 넘겨줄 수 있다.

function runTwice (str,callback) { //고차함수. str,callback의 함수를 매개변수로 받음. str, callback 콜백함수인데, 어디있지?
    console.log(callback("--" + str));
    console.log(callback(str));
    
}

runTwice("안녕",sayHello);

runTwice("안녕", (callback) => `반가워 ${callback}`);

// 반환된 함수 -> 자신이 생성될 때의 변수를 기억한다. (클로저)


function makeMultiplier(factor) { //function n을 받아서, n*factor(2) . 고차함수
    return function (n) {
        return n*factor
    }
}

const double = makeMultiplier(2);

console.log(double(5));

const mackAdder = (x) => {
    return (y) => {
        return x+y;
    };
};

const makeAdd = (x) => (y) => x+y;  //mackAdder의 축약.

