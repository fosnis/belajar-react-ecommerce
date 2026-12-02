import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import heroImg from './assets/hero.png'

import './App.css'

function App() {
  
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="checkout" element={<div>Checkout page test</div>} />
    </Routes>
    
   
  )
}

export default App
