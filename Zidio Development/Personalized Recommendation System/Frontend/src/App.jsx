import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Entertainment from './pages/Entertainment/Entertainment' // Uncomment when the component is ready
import Auth from './pages/Auth/Auth' // Uncomment when the component is ready
import Healthcare from './pages/Healthcare/Healthcare' // Uncomment when the component is ready
const App = () => {
  
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Entertainment/' element={<Entertainment/>}/>
        <Route path='/Healthcare/' element={<Healthcare/>}/>
        <Route path='/Auth/' element={<Auth/>}/>
      </Routes>
    </div>
  )
}

export default App
