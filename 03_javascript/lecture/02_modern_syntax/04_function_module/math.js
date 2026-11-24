//이름 내보내기.
//바깥에서 가지고 올 수 있도록 준비.
//여러개 내보내기 가능.
//export : 내보내겠다.

export const PI = 3.14;
export function add(a,b){
    return a+b;
}

export function subtract(a,b){
    return a-b;
}

//export를 붙이지 않는 것. 내보내지 않겠다!
const internalNote = "내부용이라 밖에서 못씀!"

