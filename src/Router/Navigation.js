import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Reg from './Reg'
import Login from './Login'
import Home from './Home'
import Contact from './Contact'


const Navigate = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Reg/>}></Route>
        <Route path="/Login" element={<Login/>}></Route>
        <Route path="/Home" element={<Home/>}></Route>
        <Route path="/Contact" element={<Contact/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Navigate