
/**
 *  
 * null : 값이 없다 -> 개발자가 의도적으로 값이 없다고 정의한 것.
 * undefined : 값이 없다 -> 값이 담긴 것 자체가 없는 것.(javascript 엔진이 알아서 쓸테니, 개발자는 쓸 필요가 없다. 선언만 하면 알아서 해놓음..)
 * 
 */

//선언만 해놓은 것이 undefined
var unn;
console.log(unn);

console.log(typeof null); //javascript 만들어질 때 구현 실수지만, null을 쓸 거다.
console.log(typeof undefined);


var maybe = null;
//object라고 붙이면 null이 object가 된다.
if(typeof null == 'object'){
    console.log(maybe);
    
}

