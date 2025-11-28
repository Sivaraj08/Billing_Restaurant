import React from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import User from './User'
import Users from './Users'

const Usernav = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<User/>}></Route>
        <Route path='/Users' element={<Users/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Usernav