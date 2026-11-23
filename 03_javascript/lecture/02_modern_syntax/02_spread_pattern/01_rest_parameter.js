/**
 * 나머지 매개변수
 *  - 매개 변수 앞에 점 세개를 붙이면(...) 전달된 인자들을 한 곳에 모아 배열로 만들어줌.
 *  - 
 * 
 */

function merge(msg1, msg2){
    return msg1 + msg2;
}

console.log(merge("안녕하세요"));
console.log(merge("안녕하세요", "반갑습니다"));
console.log(merge("안녕하세요", "반갑", "정돈"));

function mergeAll(...args) {
    console.log(Array.isArray(args)); //불린으로 받고 싶을 때. 근데 다 true네. 언제 false가 나오는거지?
    
    let message =  '';  // 매개변수 인자들을 배열로 묶어서 args 변수에 담아줌.

    for(const arg of args) message += arg;

    return message;
}

console.log(mergeAll("안녕하세요"));
console.log(mergeAll("안녕하세요", "반갑습니다"));
console.log(mergeAll("안녕하세요", "반갑", "정돈"));


//RestParameter 주의점.
//RestParameter 반드시 마지막에 위치할 것.
function introduce(name, ...hobbies){
    return `${name}의 취미는 ${hobbies.join(",")}압나더`
}

console.log(introduce("강영찬", "헬스", "코노", "도장"));


