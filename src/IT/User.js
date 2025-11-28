import React from 'react'
import { useNavigate } from 'react-router-dom';
import {  useState } from "react";

const User = () => {
  const [name, setName] = useState("");
  const nav=useNavigate();

  const handlechange=(e)=>{
    setName(e.target.value);
  };
  const handlenext = () =>{
    nav("/Users" , {state:{name}})
  }

  return (
    <div>
      <center>
        <h1>What is your name?</h1>
        <input value={name} type="text" onChange={handlechange} /><br /><br />
        <button onClick={handlenext}>Next</button>
      </center>
    </div>
  )
}

export default User