import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Users = () => {
  const nav = useNavigate();
  const location = useLocation();
  const {name} = location.state;
  const handleback = () =>{
    nav("/")
  }

  return (
    <div>
      <center>
        <h1>My name is {name}</h1>
        <button onClick={handleback}>Back</button>
      </center>
    </div>
  )
}

export default Users