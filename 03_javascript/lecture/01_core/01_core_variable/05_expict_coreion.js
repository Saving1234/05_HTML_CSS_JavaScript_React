 //명시적 형변환
 // - 암묵적 변환은 예측하기 어려워 명시적으로 실무에서 많이 사용함.

 console.log(String(10)); //문자열 10.
 console.log(String(true)); //문자열 true
 console.log(String(null));

 console.log((10).toString()); //스트링으로 형변환.

 console.log(Number('10'));
 console.log(Number('10.5'));
 console.log(Number(true));

 //parseInt() : 정수부분만 변환.
//앞에서부터 읽을 수 있는 만큼만 읽는다. 
 console.log(parseInt('10.5'));
 console.log(parseInt('10.5px'));

 //boolean

 console.log('===== Boolen===');
 console.log(Boolean('JavaScript'));
 console.log(Boolean(0));

 //더 자주쓰는 표현
 console.log(!''); //빈문자열은 false인데, !로 not을 적용. 그래서 true로 변함. ! 하나 더 붙이면 다시 false.
 
 
 
 
 
 
 
 