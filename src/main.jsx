import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/App/App.jsx'

createRoot(document.body).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
