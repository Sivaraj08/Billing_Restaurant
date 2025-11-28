import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Link = () => {
    
    const [name,setName]=useState([])
    const [user,setUser]=useState("")
    useEffect(() => {
      axios.get("https://jsonplaceholder.typicode.com/users").then((a)=>{console.log(a.data)
        setName(a.data)
      });   
      return () => {
        
      }
    }, [])

    const  handleChange = (e) =>
    {
        setUser(e.target.value)
    }
    const handlePost=()=>
    {
        axios.post("https://jsonplaceholder.typicode.com/users",{username:user}).then((b)=>{console.log(b.data)})
    }

    
  return (
    <div>
        <div>
            <input type='text' placeholder='Enter your name' value={user} onChange={handleChange}/>
            <button onClick={handlePost}>POST</button>
        </div>
        <ol>
        {name.map((value)=>(<li key={value.id}>{value.name}</li>))}
        </ol>
    </div>
  )
}

export default Link