import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import { Checkout } from './pages/Checkout'
import { orders } from './pages/oreders'
import heroImg from './assets/hero.png'

import './App.css'

function App() {
  
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/oreders" element={<oreders />} />
    </Routes>
    
   
  )
}

export default App
