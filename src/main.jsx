import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import App from './App'
import { ApplicationProvider } from './context/ApplicationContext'
import 'react-toastify/dist/ReactToastify.css'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ApplicationProvider>
        <App />
        <ToastContainer position="top-right" autoClose={2500} theme="colored" />
      </ApplicationProvider>
    </BrowserRouter>
  </StrictMode>,
)