import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"
import Admin from './Pages/Admin/Admin.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter> <App /></BrowserRouter>
  </StrictMode>,
)
