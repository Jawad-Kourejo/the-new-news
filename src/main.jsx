import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <div className='light:bg-white light:text-blackk
          dark:bg-neutral-900 dark:text-white overflow-hidden relative'>
    <App />
    </div> 
  </BrowserRouter>
  </StrictMode>
) 
