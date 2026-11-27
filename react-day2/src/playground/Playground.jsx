import { useEffect, useState } from "react"

export default function Playground() {

  const [text, setText] =useState("불러오는 중...");

  //화면이 그려지면 동작.
  // 의존성([])이면 화면이 처음 나타날 때 한번만 동작.
  useEffect(()=> {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then((res) => res.json())
    .then((data) => setText(JSON.stringify(data, null, 2)));
  }); //화면이 그려지면 동작하는데, 매우 빨리 일어나기에 화면 켜면 바로 데이터가 나올 것이다.

  return (
    <div>
      <h3>JSON PlaceHolder</h3>
      <pre>{text}</pre>
    </div>
  )
}

/**
 * 처음엔 불러오는 중... 화면이 다 그려지면 fetch에 있는 링크 들어감. 가지고 오면 응답. 링크의 data 
 */
