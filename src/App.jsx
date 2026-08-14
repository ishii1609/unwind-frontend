import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Landing from './Pages/Landing'
import Meditation from './Pages/Meditation'
import Journal from './Pages/Journal'
import Sleep from './Pages/Sleep'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/dashboard'element={<Dashboard/>}/>
        <Route path='/'element={<Landing/>}/>
        <Route path='/meditation' element={<Meditation/>}/>
        <Route path='/sleep' element={<Sleep/>}/>
        <Route path='/journal' element={<Journal/>}/>


      </Routes>
    </div>
  )
}

export default App