import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import WebNovelApp from './webnovel/WebNovelApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WebNovelApp />
  </StrictMode>,
)
