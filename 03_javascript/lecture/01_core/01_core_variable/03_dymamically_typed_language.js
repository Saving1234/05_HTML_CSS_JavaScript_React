
/**
 * 타입
 * - 정적(static)/ 동적(dynamic) 타입 : 타입을 '언제' 검사하느냐?
 *   정적 : 컴파일 시점에 타입을 검사. -> 실행하기 전에 알려줌 java, kotlin, c, c++
 *   동적 : 실행 시점에 검사 -> 실행하야 알 수 있음 javaScript, Python.
 * 
 *   강한/ 약한 타입 : 타입이 다를 때 얼마나 엄격한가.
 *    강타입 : 타입이 다르면 오류를 냄(java, python)
 *    약타입 : 타입이 다르면 알아서 바꿔서 계산(javaScript). 그래서 예외를 안냄.
 */

var name = "홍길동";
name= 5;

console.log(name);

//타입 검사를 종종해야한다.
//예.

var name ="인간";
console.log(typeof name);

// 문자열이 숫자로 자동으로 바뀜.
// 어디서 문제 났는지 모르니까, 개빡침.
// *하면 그만큼 문자열이 나오는건 파이썬.

console.log(1+ "1");
console.log(1- "1");



