import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Qrcode from './Qrcode.jsx'
import './Qrcode.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Qrcode/>
  </StrictMode>,
)
