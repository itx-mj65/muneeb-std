import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { Countercontext } from './context/context.js'


createRoot(document.getElementById('root')).render(
  <BrowserRouter >
    <Countercontext.Provider value={"hello i am from use context hook"}   >
      <StrictMode>
        <App />

      </StrictMode>
    </Countercontext.Provider>

  </BrowserRouter>
)
