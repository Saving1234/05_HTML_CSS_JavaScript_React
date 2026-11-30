import axios from "axios";

// 서버 주소는 이 파일에만 둔다.
const client = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});

export default client;
