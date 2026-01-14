import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './assets/pages/Home'
import Notfound from './assets/pages/Notfound'
import { Toaster } from '@/components/ui//toaster'

const App = () => {
  return (
   <>
  
   <Toaster/>
    <BrowserRouter>
        <Routes>
          <Route index element={<Home/>} />
          <Route path="*" element={<Notfound/>} />
        </Routes>
    </BrowserRouter>
   </> 
  )
}

export default App
