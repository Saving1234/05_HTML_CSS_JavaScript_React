import { useState } from 'react'
import Header from './Header'
import { Outlet } from 'react-router'

export default function Layout() {
  const [count, setCount] = useState(0);
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Outlet/>
      </main>
      <footer className="footer">React Blog · 데이터: JSONPlaceholder (연습용 가짜 API)
      

      </footer>
    </div>
  )
}
