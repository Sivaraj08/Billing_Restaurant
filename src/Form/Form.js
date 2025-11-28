import { Label } from "@mui/icons-material";
import { red } from "@mui/material/colors";
import React, { useState } from "react";
const Form = ()=>{
    const[name,setName]=useState("");
    const[pass,setPass]=useState("");
    const[nameError,setnameError]=useState(false);
    
    const handleUser=(e)=>{

        setName(e.target.value);
    }
    const handlePass=(e)=>{
        setPass(e.target.value);
    }
    const handleSumbit=(e)=>{
        e.preventDefault();
        setnameError(false);
        if(name===""&&pass===""){
            alert("The input field is empty");
        }
        else if(name.length<10){
            setnameError(true);
        }
        else if(name.length>10){
            alert("Data uploaded");
        }
    }
    return(
        <div>
            <form>
                <label>Username:</label>
                <input type="text" name="username" onChange={handleUser} />
                {nameError && <p style={{color:'red'}}>The username must be above 10 characters</p>}
                <br/>
                <label>Password:</label>
                <input type="text" name="username" onChange={handlePass}/>
                <br></br>
                <button type="submit" onClick={handleSumbit}>Submit</button>
            </form>
        </div>
    )
};
export default Form;