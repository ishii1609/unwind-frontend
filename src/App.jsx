import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Landing from './Pages/Landing'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/dashboard'element={<Dashboard/>}/>
        <Route path='/'element={<Landing/>}/>

      </Routes>
    </div>
  )
}

export default App