/* 문제 03. 스프레드로 배열과 객체 만들기
   유형 : 코드 작성 | 난이도 : ★★☆

   아래 함수들을 스프레드 문법으로 완성한다. (concat, push, Object.assign 은 쓰지 않는다)
     merge(a, b)                 : 두 배열을 이어 붙인 새 배열
     prepend(list, item)         : 맨 앞에 item 을 넣은 새 배열
     insertAt(list, index, item) : index 위치에 item 을 끼워 넣은 새 배열 (slice 와 함께 쓴다)
     getMax(numbers)             : 가장 큰 값 (Math.max)
     createButton(options)       : 기본값 { type: 'button', size: 'md', disabled: false } 위에
                                   options 를 덮어쓴 새 객체. options 를 넘기지 않아도 동작해야 한다.
*/

function merge(a =[], b= []) {
    
 return [...a, ...b];



}
function prepend(list=[], item) {

    return [item, ...list];

}
function insertAt(list =[], index, item) {

    return [...list,item].sort();
    

}
function getMax(numbers =[]) {

    

 return Math.max(...numbers);  /// ...만 쓰면, 덮고 있던 배열을 벗어버린다. [...] 쓰면, 스프레드로 가져와서 벗겨내지만, 다시 배열을 덮는다. 다만!! 객체는 무조건 {} 필요!
   


}
function createButton(options={}) {
   
  

   const newOption = {
     type: 'button',
     size: 'lg',
     disabled: false
   };

   return {...newOption, ...options};   // 앞이 기준이 되기 때문에, 구조 자체를 바꾸고 싶다면 바꾸려는 것을 기준으로 놓아야한다.


}

console.log(merge([1, 2], [3]));              // 기대 : [ 1, 2, 3 ]
console.log(prepend(['b', 'c'], 'a'));        // 기대 : [ 'a', 'b', 'c' ]
console.log(insertAt(['a', 'c'], 1, 'b'));    // 기대 : [ 'a', 'b', 'c' ]
console.log(getMax([3, 17, 8]));              // 기대 : 17
console.log(createButton({ size: 'lg' }));    // 기대 : { type: 'button', size: 'lg', disabled: false }
console.log(createButton());                  // 기대 : { type: 'button', size: 'md', disabled: false }
